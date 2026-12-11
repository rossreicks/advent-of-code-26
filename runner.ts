const day = Bun.argv[2];

if (!day) throw new Error("day param required");

if (Number.isNaN(day)) {
    throw new Error("Day Param must be a number. ie: `bun run day 2`")
}

process.chdir(`${import.meta.dir}/day${day}`);
await import(`./day${day}/day${day}.ts`);
