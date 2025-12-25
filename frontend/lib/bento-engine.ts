export type GridTile = {
  row: number,
  col: number,
  rowSpan: number,
  colSpan: number,
  hidden: boolean,
  spanKey: string,
}

export type Grid = Array<GridTile>;

export function initGrid(rows: number, cols: number): Grid {

  const grid: Grid = [];
  let counter = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      grid.push({
        row: r,
        col: c,
        rowSpan: 1,
        colSpan: 1,
        hidden: false,
        spanKey: `c${ counter++ } `,
      });
    }
  }

  return grid;
}

export function findAnchorIndex(grid: Grid, spanKey: string) {
  return grid.findIndex(
    cell => cell.spanKey === spanKey && !cell.hidden
  );
}

export function spanDown(grid: Grid, cellIndex: number, rows: number, cols: number) {
  const gridCopy = [...grid];
  const spanCell = gridCopy[cellIndex];

  const newRowSpan = spanCell.rowSpan + 1;

  if (spanCell.row + newRowSpan > rows) {
    return gridCopy;
  }

  gridCopy[cellIndex] = {
    ...spanCell,
    rowSpan: newRowSpan,
  };

  for (let r = 1; r < newRowSpan; r++) {
    for (let c = 0; c < spanCell.colSpan; c++) {
      const coveredIndex = cellIndex + r * cols + c;

      gridCopy[coveredIndex] = {
        ...gridCopy[coveredIndex],
        hidden: true,
        spanKey: spanCell.spanKey,
      };
    }
  }

  return gridCopy;
}


export function spanRight(grid: Grid, cellIndex: number, rows:number, cols: number) {
  const gridCopy = [...grid];
  const spanCell = gridCopy[cellIndex];

  const newColSpan = spanCell.colSpan + 1;

  if (spanCell.col + newColSpan > cols) {
    return gridCopy;
  }

  gridCopy[cellIndex] = {
    ...spanCell,
    colSpan: newColSpan,
  };

  for (let c = 1; c < newColSpan; c++) {
    for (let r = 0; r < spanCell.rowSpan; r++) {
      const coveredIndex = cellIndex + c + r * cols;

      gridCopy[coveredIndex] = {
        ...gridCopy[coveredIndex],
        hidden: true,
        spanKey: spanCell.spanKey,
      };
    }
  }

  return gridCopy;
}

export function spanDownByKey(grid: Grid, spanKey: string, rows: number, cols: number) {
  const index = findAnchorIndex(grid, spanKey);
  if (index === -1) return grid;
  return spanDown(grid, index, rows, cols);
}

export function spanRightByKey(grid: Grid, spanKey: string, rows: number, cols: number) {
  const index = findAnchorIndex(grid, spanKey);
  if (index === -1) return grid;
  return spanRight(grid, index, rows, cols);
}


export function getGridRepresentation(grid: Grid, rows: number, cols: number) {
  const areas = [];
  const children = [...new Set(grid.map(c => c.spanKey))];

  for (let r = 0; r < rows; r++) {
    const start = r * cols;
    const end = start + cols;
    const row = grid
      .slice(start, end)
      .map(c => c.spanKey)
      .join(" ");

    areas.push(`"${row}"`);
  }

  return { areaString: areas, children };
}