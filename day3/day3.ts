type Row = number;
type Column = number;
type Coord = [Row, Column]

async function readFileAsGrid(path: string) {
    const file = Bun.file(path);
    const lines = (await file.text()).trim().split("\n");

    const grid = []
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i]

        if (!line) continue;
        grid[i] = line.split('')
    }

    return grid
}

function isSquare(...coords: Coord[]) {
    return coords.every(([row, column]) => grid[row]?.[column] === '#')
}

function coordsFrom2Points(x1: number, y1: number, x2: number, y2: number): Coord[] {
    const deltaX = x2 - x1;
    const deltaY = y2 - y1;
    const x3 = x1 + deltaY;
    const y3 = y1 - deltaX;
    const x4 = x3 + deltaX;
    const y4 = y3 + deltaY;

    return [[x1, y1], [x2, y2], [x3, y3], [x4, y4]]
}


function computeTrees(grid: string[][], allowOffset = false) {
    const height = grid.length
    const firstRow = grid[0]
    if (!firstRow) throw 'grid invalid'
    const width = firstRow.length

    let trees = 0

    for (let row = 0; row < height-1; row++) {
        for (let column = 0; column < width-1; column++) {
            const pos = grid[row]![column]!
            if (pos != '#') continue

            for (let rowOffset = 0; row + rowOffset < height; rowOffset++) {
                for (let seeker = column+1; seeker < width; seeker++) {
                    if (isSquare(...coordsFrom2Points(row, column, row+rowOffset, seeker))) {
                        trees++
                    }
                }

                if (!allowOffset) break
            }
        }
    }

    return trees
}

const grid = await readFileAsGrid('./input.txt')

console.log('p1 %s', computeTrees(grid, false))
console.log('p2 %s', computeTrees(grid, true))

