const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset')
let currentPlayer='X';
let gameActive=true;

statusText.textContent = `Player ${currentPlayer}'s turn`;// Set initial text

function checkWinner() {
  const winningConditions=[
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return winningConditions.some(condition =>{
    const [a,b,c]=condition;
    return cells[a].textContent &&
      cells[a].textContent===cells[b].textContent &&
      cells[a].textContent===cells[c].textContent;
  });
}
function isDraw() {
  return [...cells].every(cell => cell.textContent !== '');
}
cells.forEach(cell =>{
  cell.addEventListener('click',() =>{
    if (cell.textContent===''&& gameActive){
      cell.textContent=currentPlayer;
      if (checkWinner()){
        statusText.textContent=`${currentPlayer} wins!`;
        gameActive=false;
        return;
      }
      if (isDraw()) {
        statusText.textContent = `Draw!`;
        gameActive = false;
        return;
      }
      currentPlayer=currentPlayer==='X'?'O':'X'
      statusText.textContent=`Player ${currentPlayer}'s turn`;//Update text
    }
  });
});


if (resetBtn) {
  resetBtn.addEventListener('click',()=>{
    cells.forEach(cell=>cell.textContent='');//Clear all squares
    currentPlayer='X';//Reset to X
    gameActive = true;
    statusText.textContent= `Player ${currentPlayer}'s turn`;//Reset Status
  });
}
