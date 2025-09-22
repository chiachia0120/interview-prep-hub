import asyncio
from prisma import Prisma

db = Prisma()

async def main():
    await db.connect()
    users = await db.user.find_many()
    print("Users in DB:", users)
    await db.disconnect()

if __name__ == "__main__":
    asyncio.run(main())
