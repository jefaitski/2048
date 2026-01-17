let board = [
    [0, 2, 0, 0],
    [0, 2, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
];
  
function clone(board) {
  return board.map(row => row.slice());
}
  
function update_row(start, row) {
  for (let i = start; i < start + 4; i++) {
    let cell = document.getElementById("cell" + i);
    let value = row[i - start];

    cell.className = ""; 

    if (value === 0) {
      cell.innerHTML = "";
    } else {
      cell.innerHTML = value;
      cell.classList.add("tile-" + value);
    }
  }
}
  
function update_board(board) {
  for (let i = 0; i < 4; i++) {
    let num = (i * 4) + 1;
    update_row(num, board[i]);
  }
}
  
function left(board) {
  let newboard = [];

  for (let row of board) {
    row = row.filter(num => num !== 0);

    for (let i = 0; i < row.length - 1; i++) {
      if (row[i] === row[i + 1]) {
        row[i] *= 2;
        row[i + 1] = 0;
      }
    }

    row = row.filter(num => num !== 0);
    while (row.length < 4) row.push(0);
    newboard.push(row);
  }

  return newboard;
}
  
  function right(board) {
    let reversed = board.map(row => row.slice().reverse());
    let moved = left(reversed);
    return moved.map(row => row.reverse());
  }
  
  function RtC(board) {
    let new_board = [];
    for (let i = 0; i < 4; i++) {
      let row = [];
      for (let j = 0; j < 4; j++) {
        row.push(board[j][i]);
      }
      new_board.push(row);
    }
    return new_board;
  }
  
  function up(board) {
    return RtC(left(RtC(board)));
  }
  
  function down(board) {
    return RtC(right(RtC(board)));
  }
  
  function boards_equal(a, b) {
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        if (a[i][j] !== b[i][j]) return false;
    return true;
  }

  function checkNotMoving(oldboard,newboard){
    for(let i =0; i <4;i++){
      for(let j=0; j<4;j++){
        if (oldboard[i][j]!== newboard[i][j])
          return false
      }
    }
  }
  
  function check_lose(board){
    up_board = up(board);
    down_board = down(board);
    left_board = left(board);
    right_board = right(board);
    if (checkNotMoving(up_board, board) && checkNotMoving(down_board, board) && checkNotMoving(left_board, board) && checkNotMoving(right_board, board)){
      return true
    }
    else return false
  }
  
  function randomnum(board, oldboard) {
    if (boards_equal(board, oldboard)) return board;
  
    let empty = [];
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++)
        if (board[i][j] === 0) empty.push([i, j]);
  
    if (empty.length === 0) return board;
  
    let [x, y] = empty[Math.floor(Math.random() * empty.length)];
    board[x][y] = Math.random() < 0.1 ? 4 : 2;
  
    return board;
  }
  
  document.addEventListener("keydown", function(event) {
    let key = event.key.toLowerCase();
    let oldboard = clone(board);
  
    if (key === "a") board = left(board);
    else if (key === "d") board = right(board);
    else if (key === "w") board = up(board);
    else if (key === "s") board = down(board);
    else return;
  
    board = randomnum(board, oldboard);
    update_board(board);
  });
  
  update_board(board);