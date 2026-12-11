function buildFrequencyMap(values: number[]) {
    const map = new Map<number, number>();

    for (const value of values) {
        const cur = map.get(value);

    	if (!cur) {
    		map.set(value, 0);
    	}

    	map.set(value, (cur ?? 0) + 1);
    }

    return map;
}

function sortMapByFrequency(map: Map<number, number>, ascending = false) {
    return [...map.entries()].sort((a, b) => ascending ? a[1] - b[1] : b[1] - a[1])
}

const lines = (await Bun.file('./input.txt').text()).trim().split("\n").map(x => Number(x))

const frequencyMap = buildFrequencyMap(lines);

// p1
const top3 = sortMapByFrequency(frequencyMap).slice(0, 3)
console.log('part1: %s', top3.reduce((prev, [cur]) => prev * cur, 1))

// p2
const lowest3 = sortMapByFrequency(frequencyMap, true).slice(0, 3)
console.log('part2: %s', lowest3.reduce((prev, [cur]) => prev * cur, 1))
