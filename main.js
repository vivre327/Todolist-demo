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
let tabs = document.querySelectorAll(".task-tabs div"); //모든걸 가져옴
let taskList = [];
// let tabs = document.querySelectorAll(".task-tabs div");
let mode = "all";
let filterList = [];

addButton.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});


for(let i = 1; i < tabs.length; i++){ //탭버튼의 underline요소는 제외하기 위해 1부터 시작
  tabs[i].addEventListener("click", function (event) {//왜 클릭이벤트가 반복문 안에 있지?for문이 시작되면 자동클릭?
    filter(event)
  });
}

// for문을 안쓰면. 필터가 필요한 모든 버튼에 내가 반복해서 클릭이벤트를 붙여주는 코드를 작성해야한다.(비효율)
// for문이 돌면 자동으로 모든 tab버튼에 클릭이벤트핸들러가 연결된다. 
// 실제 클릭은 사용자가 눌러야 실행된다!!
// 나는 머리가 따라주지 않는다.
// event는 "지금 무슨 일이 일어났는지" 정보를 담고 있는 객체다.
// event는 apple,grape처럼 내가 작명하는 매개변수명같은게 아니다. "지금 무슨 일이 일어났는지"정보를 담고 있는 객체다!
// 클릭된 요소, 마우스 위치, 키보드 입력 등..?
// 필터를 만드는 로직이 머리에 떠오르지 않는다.
// 아직도 로직이 이해가 안간다. 새로운 직업을 찾아야 겠다.

function addTask() {
  
  // 3번: 입력값이 비어있으면 할일 추가 안함
  if (taskInput.value.trim() === "") {
    return;
  }
  
  let task = {
    // value에도 함수를 넣을 수 있구나?
    id: randomIDGenerate(), // 고유한 아이디 부여해주기
    taskContent: taskInput.value,
    isComplete: false
  }

  taskList.push(task);
  
  // 1번: 할일 추가 후 입력창 비우기
  taskInput.value = "";

  // console.log(taskList);
  if (mode === "ongoing") {
    filterList = taskList.filter(t => !t.isComplete);
  } else if (mode === "done") {
    filterList = taskList.filter(t => t.isComplete);
  }
  render();
}


function render() {
  // 1. 내가
  let list = [];
  if(mode === "all") {
    // 전체 리스트를 보여준다.
    list = taskList;
  } else if(mode === "ongoing" || mode === "done") {
    list = filterList;
    // 진행중이 ㄴ아이템을 보여준다. 
    // task.isComplete = false 인걸 보여준다
  }
  
  let resultHTML = '';

  for (let i = 0; i < list.length; i++) {
    if(list[i].isComplete == true) {
      
      resultHTML += `
          <div class="task">
            <div class="task-cont task-done">${list[i].taskContent}</div>
            <div class="btn-area">
              <button class="icon-btn refresh" onClick="toggleComplete('${list[i].id}')"></button>
              <button class="icon-btn delete" onClick="deleteTask('${list[i].id}')"></button>
            </div>
          </div>
      `;
    } else {
      resultHTML += `
          <div class="task">
            <div class="task-cont ">${list[i].taskContent}</div>
            <div class="btn-area">
              <button class="icon-btn chk" onClick="toggleComplete('${list[i].id}')"></button>
              <button class="icon-btn delete" onClick="deleteTask('${list[i].id}')"></button>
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
  
  // ★★★ 여기만 추가! 상태가 바뀌면 현재 탭을 다시 필터링 ★★★
  if (mode === "ongoing") {
    filterList = [];
    for(let i = 0; i<taskList.length; i++) {
      if(taskList[i].isComplete === false){
        filterList.push(taskList[i]);
      }
    }
  } else if (mode === "done") {
    filterList = [];
    for(let i = 0; i<taskList.length; i++) {
      if(taskList[i].isComplete === true){
        filterList.push(taskList[i]);
      }
    }
  }
  
  render(); // 다시 렌더링 해주기
  console.log(taskList);
}

function deleteTask(id) {
  // ★★★ 여기만 수정! 원래 방식 그대로 for문으로 ★★★
  for(let i = 0; i < taskList.length; i++) {
    if(taskList[i].id === id) {
      taskList.splice(i, 1);
      break;
    }
  }

  // ★★★ 여기만 추가! 삭제 후 현재 탭을 다시 필터링 ★★★
  if (mode === "ongoing") {
    filterList = [];
    for(let i = 0; i<taskList.length; i++) {
      if(taskList[i].isComplete === false){
        filterList.push(taskList[i]);
      }
    }
  } else if (mode === "done") {
    filterList = [];
    for(let i = 0; i<taskList.length; i++) {
      if(taskList[i].isComplete === true){
        filterList.push(taskList[i]);
      }
    }
  }

  render();
}


function filter(event){ // event를 받아오는게 이해가 안감!!!!!사용먼저하고 함수를 나중에 만들어서 헷갈리나?
  console.log("filter", event.target.id);
  mode = event.target.id;
  filterList = []

  let underline = document.getElementById("under-line");
  underline.style.left = event.target.offsetLeft + "px";
  underline.style.width = event.target.offsetWidth + "px";

  if(mode === "all") {
    // 전체 리스트를 보여준다.
    render();
  } else if(mode === "ongoing") {
    // 진행중이 ㄴ아이템을 보여준다. 
    // task.isComplete = false 인걸 보여준다
    for(let i = 0; i<taskList.length; i++) {
      if(taskList[i].isComplete === false){
        filterList.push(taskList[i]);
      }
    }
    console.log("진행중", filterList);
    render();

  } else if (mode === "done"){
    // 끝나는 케이스
    // task.isComplete = true 인걸 보여준다
    for(let i = 0; i<taskList.length; i++) {
      if(taskList[i].isComplete === true){
        filterList.push(taskList[i]);
      }
    }
    render();
  }
}

function randomIDGenerate() {
  // 이 함수의 결과물이 밖에서 보여야 하니까 return 으로 뱉어주기
  return '_' + Math.random().toString(36).substr(2, 9);
}


// 과제
// bar가 탭을 누를 때마다 이동하게 만들기
// 진행중 또는 끝남 에서는 삭제 버튼을 누르면 진짜로 삭제가 되게 만들기
// 투두앱 디자인하기