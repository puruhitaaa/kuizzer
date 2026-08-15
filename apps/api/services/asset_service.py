import httpx
from typing import Optional
from config import settings

class AssetService:
    @staticmethod
    async def search_wikimedia(query: str) -> Optional[str]:
        """
        Search Wikimedia Commons API (100% free, no API key needed).
        Ideal for flags, landmarks, famous historical figures, and nature.
        """
        url = "https://en.wikipedia.org/w/api.php"
        params = {
            "action": "query",
            "format": "json",
            "prop": "pageimages",
            "piprop": "original|thumbnail",
            "pithumbsize": 1000,
            "generator": "search",
            "gsrsearch": query,
            "gsrlimit": 1,
        }
        headers = {"User-Agent": "KuizzerQuizApp/1.0 (contact@kuizzer.internal)"}

        try:
            async with httpx.AsyncClient(timeout=8.0) as client:
                res = await client.get(url, params=params, headers=headers)
                if res.status_code == 200:
                    data = res.json()
                    pages = data.get("query", {}).get("pages", {})
                    for _, page in pages.items():
                        if "original" in page:
                            return page["original"]["source"]
                        if "thumbnail" in page:
                            return page["thumbnail"]["source"]
        except Exception as e:
            print(f"[AssetService] Wikimedia search failed for '{query}': {e}")
        return None

    @staticmethod
    async def search_pexels(query: str, orientation: str = "portrait") -> Optional[str]:
        """
        Search Pexels Free Stock Photo API.
        """
        if not settings.PEXELS_API_KEY:
            return None

        url = "https://api.pexels.com/v1/search"
        headers = {"Authorization": settings.PEXELS_API_KEY}
        params = {"query": query, "per_page": 1, "orientation": orientation}

        try:
            async with httpx.AsyncClient(timeout=8.0) as client:
                res = await client.get(url, params=params, headers=headers)
                if res.status_code == 200:
                    data = res.json()
                    photos = data.get("photos", [])
                    if photos:
                        return photos[0]["src"]["large2x"] or photos[0]["src"]["large"]
        except Exception as e:
            print(f"[AssetService] Pexels search failed for '{query}': {e}")
        return None

    @classmethod
    async def fetch_image_for_query(cls, query: str, orientation: str = "portrait") -> str:
        """
        Fetches an image with fallback priority:
        1. Pexels (if API key provided)
        2. Wikimedia Commons (Free open API)
        3. Unsplash source URL fallback
        """
        # Try Pexels first
        pexels_img = await cls.search_pexels(query, orientation)
        if pexels_img:
            return pexels_img

        # Try Wikimedia Commons
        wiki_img = await cls.search_wikimedia(query)
        if wiki_img:
            return wiki_img

        # Fallback to high-quality Unsplash direct query CDN
        sanitized_query = query.replace(" ", "+").replace(",", "")
        return f"https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1080&auto=format&fit=crop&q=80"

asset_service = AssetService()
