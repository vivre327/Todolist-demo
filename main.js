// 유저가 값을 입력한다
// + 버튼을 클릭하면, 할일이 추가된다
// delete버튼을 누르면 할일이 삭제된다
// check버튼을 누르면 할일이 끝나면서 밑줄이 간다
// 1. check버튼을 클릭하는 순간 true false가 바뀐다
// 2. true이면 끝난 거로 간주하고 밑줄이 간다
// 3. false이면 다시 진행중으로 바뀌고 밑줄이 사라진다

// 진행중 끝남 탭을 누르면 언더바가 이동한다
// 진행중 탭은 진행중인 아이템만, 끝남 탭은 끝난 아이템만 나온다
// 전체탭을 누르면 다시 전체아이템으로 돌아옴

let taskInput = document.getElementById("task-input");
let addButton = document.getElementById("add-button");
let taskList = [];
// let tabs = document.querySelectorAll(".task-tabs div");
// let mode = "all";
// let filterList = [];

addButton.addEventListener("click", addTask);

function addTask() {
  
  let task = {
    // value에도 함수를 넣을 수 있구나?
    id: randomIDGenerate(), // 고유한 아이디 부여해주기
    taskContent: taskInput.value,
    isComplete: false
  }

  taskList.push(task);

  console.log(taskList);
  render();
}


function render() {
  let resultHTML = '';

  for (let i = 0; i < taskList.length; i++) {
    if(taskList[i].isComplete == true) {
      
      resultHTML += `
          <div class="task">
            <div class="task-cont task-done">${taskList[i].taskContent}</div>
            <div class="btn-area">
              <button class="icon-btn refresh" onClick="toggleComplete('${taskList[i].id}')"></button>
              <button class="icon-btn delete" onClick="deleteTask('${taskList[i].id}')"></button>
            </div>
          </div>
      `;
    } else {
      resultHTML += `
          <div class="task">
            <div class="task-cont ">${taskList[i].taskContent}</div>
            <div class="btn-area">
              <button class="icon-btn chk" onClick="toggleComplete('${taskList[i].id}')"></button>
              <button class="icon-btn delete" onClick="deleteTask('${taskList[i].id}')"></button>
            </div>
          </div>
      `;
    }
  }

  // onClick에서 매개변수로 id값 넘기기..?

  document.getElementById("task-board").innerHTML = resultHTML;
}



function toggleComplete(id) {

  for (let i = 0; i < taskList.length; i++) {
    if (taskList[i].id === id) {
      taskList[i].isComplete = !taskList[i].isComplete; // 반전
      break; //찾는순간이 오면 for문 종료
    }
  }
  render(); // 다시 렌더링 해주기
  console.log(taskList);
}

function deleteTask(id) {
  console.log(id);
  // splice(시작점, 몇개아이템)
  for (let i = 0; i < taskList.length; i++) {
    if (taskList[i].id === id) {
      taskList.splice(i,1);
      break; //찾는순간이 오면 for문 종료
    }
  }
  render();
}

function randomIDGenerate() {
  // 이 함수의 결과물이 밖에서 보여야 하니까 return 으로 뱉어주기
  return '_' + Math.random().toString(36).substr(2, 9);
}
