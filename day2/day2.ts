function buildOptimalProgram(program: string) {
    const priority = 'rvbgyo'

    const instructionMap = new Map<String, number>();

    for (const instruction of program) {
        const instrCount = instructionMap.get(instruction)
        instructionMap.set(instruction, instrCount ? instrCount + 1 : 1)
    }

    let newProgram = ''

    for (const val of priority) {
        const numToAdd = instructionMap.get(val);

        if (numToAdd) {
            newProgram += val.repeat(numToAdd)
        }
    }

    return newProgram;
}

function computeProgramDistance(program: string) {
    function letter(index: number) {
        return ['r', 'o', 'y', 'g', 'b', 'v'][index % 6]
    }

    let cursor = 0;
    let distance = 0;
    let i = 0

    while (cursor < program.length) {
        i++
        const instruction = program[cursor];
        const val = letter(i)
        if (distance === 0 && val === 'r') continue
        if (instruction === val) {
            cursor++
        }
        distance++
    }

    return distance
}



const program = await (await (Bun.file('./input.txt').text())).trim()

console.log('p1 %s', computeProgramDistance(program))
console.log('p2 %s', computeProgramDistance(buildOptimalProgram(program)))
