import os
import requests

TOKEN = os.environ["APIFY_TOKEN"]

def run_actor(actor_slug: str, payload: dict):
    url = f"https://api.apify.com/v2/acts/{actor_slug}/run-sync-get-dataset-items?token={TOKEN}"
    res = requests.post(url, json=payload, timeout=120)
    res.raise_for_status()
    return res.json()

if __name__ == "__main__":
    deals = run_actor(
        "brenocarniato~caixa-imoveis-radar",
        {"states": ["SP"], "minDiscountPercent": 40, "sortBy": "discount_desc", "maxItems": 5},
    )
    print(f"Caixa Imoveis encontrados: {len(deals)}")
    for d in deals:
        print(f"- {d['city']}/{d['state']} | R$ {d['priceBrl']} ({d['discountPercent']}% OFF) | {d['detailUrl']}")
