import asyncio
import random

from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI()


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


QUOTES = [
    "The only way to do great work is to love what you do. — Steve Jobs",
    "In the middle of every difficulty lies opportunity. — Albert Einstein",
    "It always seems impossible until it's done. — Nelson Mandela",
    "The best way to predict the future is to invent it. — Alan Kay",
    "Do what you can, with what you have, where you are. — Theodore Roosevelt",
]


@app.websocket("/ws/greet")
async def greet(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
        data = await websocket.receive_json()
        name = (data.get("name") or "").strip()
        if not name:
            await websocket.send_json({"error": "Name is required"})
            await websocket.close()
            return

        message = f"Hello {name}! {random.choice(QUOTES)}"
        words = message.split(" ")
        for i, word in enumerate(words):
            chunk = word if i == len(words) - 1 else f"{word} "
            await websocket.send_text(chunk)
            await asyncio.sleep(0.05)

        await websocket.send_json({"done": True})
        await websocket.close()
    except WebSocketDisconnect:
        return
