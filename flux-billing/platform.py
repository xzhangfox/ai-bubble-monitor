"""Platform-paid AI receipts for scheduled jobs. Never debit an arbitrary user.
Provider usage is rated before parsing, so failed JSON attempts are retained.
Published-rate model cost and invoice-dependent search charges stay separate.
"""
import json
import os
import math
from datetime import datetime, timezone
from pathlib import Path
from uuid import uuid4

PRICES = json.loads(Path(__file__).with_name('pricing.json').read_text())

def price(model, metadata, at=None):
    if model not in PRICES['rates']:
        raise ValueError(f'Unpriced model: {model}')
    if not isinstance(metadata, dict) or 'promptTokenCount' not in metadata:
        return None
    for key in ('promptTokenCount','cachedContentTokenCount','toolUsePromptTokenCount','candidatesTokenCount','thoughtsTokenCount'):
        value=metadata.get(key)
        if value is not None and (not isinstance(value,(int,float)) or not math.isfinite(value) or value<0):
            return None
    if metadata.get('candidatesTokenCount') is None and metadata.get('totalTokenCount',0) > metadata.get('promptTokenCount',0)+metadata.get('toolUsePromptTokenCount',0)+metadata.get('thoughtsTokenCount',0):
        return None
    at = at or datetime.now(timezone.utc)
    rate = dict(PRICES['rates'][model])
    if model in ('gemini-3.6-flash', 'gemini-3.7-flash', 'gemini-3.8-flash') and at.year >= 2027:
        rate.update(input=1.5, cached=.15, output=7.5)
    n = lambda key: max(0, int(metadata.get(key) or 0))
    inp = n('promptTokenCount') + n('toolUsePromptTokenCount')
    if inp > 200000 and model in ('gemini-3-pro-preview', 'gemini-3.1-pro-preview'):
        rate.update(input=4, cached=.4, output=18)
    if inp > 200000 and model == 'gemini-2.5-pro':
        rate.update(input=2.5, cached=.25, output=15)
    cached = min(inp, n('cachedContentTokenCount'))
    audio = lambda key: sum(max(0, int(i.get('tokenCount', 0))) for i in metadata.get(key, []) if str(i.get('modality')).upper() == 'AUDIO')
    ac = min(cached, audio('cacheTokensDetails'))
    a = max(0, min(inp, audio('promptTokensDetails') + audio('toolUsePromptTokensDetails')) - ac)
    cost = (max(0, inp-cached-a)*rate['input']+(cached-ac)*rate['cached']+a*rate.get('audio', rate['input'])+ac*rate.get('audioCached', rate['cached'])+(n('candidatesTokenCount')+n('thoughtsTokenCount'))*rate['output'])
    return round(cost * 1000)

def receipt(app, feature, model, response=None, *, outcome='response', path=None):
    meta = response.get('usageMetadata') if isinstance(response, dict) else None
    billable = dict(meta) if isinstance(meta,dict) else meta
    candidates = (response or {}).get('candidates') or []
    reasons = [c.get('finishReason') for c in candidates if c.get('finishReason')]
    blocked = (response or {}).get('promptFeedback',{}).get('blockReason') and not candidates
    other = any(reason not in ('STOP','MAX_TOKENS','CONTINUATION','SAFETY') for reason in reasons)
    if blocked or other:
        billable = {'promptTokenCount':0,'candidatesTokenCount':0,'thoughtsTokenCount':0}
    elif 'SAFETY' in reasons and billable is not None:
        billable.update(candidatesTokenCount=0,thoughtsTokenCount=0)
    nanos = price(model, billable)
    row = {'id': str(uuid4()), 'app': app, 'feature': feature, 'payer': 'platform',
           'model': model, 'providerResponseId': (response or {}).get('responseId'),
           'usage': meta, 'tokenNanos': nanos, 'usd': None if nanos is None else nanos/1e9,
           'fluxTokens': None if nanos is None else max(1,nanos/1e6) if nanos>0 else 0,
           'priceVersion': PRICES['version'], 'state': 'pending' if nanos is None else 'metered',
           'outcome': outcome, 'invoiceReconciliationRequired': True,
           'at': datetime.now(timezone.utc).isoformat()}
    destination = Path(path or os.environ.get('FLUX_PLATFORM_LEDGER', f'data/ai-usage/{app}.jsonl'))
    destination.parent.mkdir(parents=True, exist_ok=True)
    with destination.open('a', encoding='utf8') as handle:
        handle.write(json.dumps(row, ensure_ascii=False, separators=(',', ':'))+'\n')
    return row
