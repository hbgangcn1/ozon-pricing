"""Create the current ORM schema and stamp Alembic at head.

Use this only for a fresh local PostgreSQL database. Existing databases
should run ``alembic upgrade head`` instead.
"""

import asyncio
import sys
from pathlib import Path

from alembic import command
from alembic.config import Config

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from database import engine
from models import Base


async def _create_all() -> None:
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    await engine.dispose()


def main() -> None:
    asyncio.run(_create_all())
    command.stamp(Config("alembic.ini"), "head")
    print("Database schema created and stamped at head.")


if __name__ == "__main__":
    main()
