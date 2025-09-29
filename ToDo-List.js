const ToDoList=[];
renderToDoList();
function renderToDoList(){
    let todoHtml='';
    for(let i=0;i<ToDoList.length;i++){
        const todoObject=ToDoList[i];
        //const name=todoObject.name;
        //const dueDate=todoObject.dueDate;
        const{name,dueDate}=todoObject; //This is called Destructuring  
        const html=`
            <div>${name}</div>
            <div>${dueDate}</div>
            <button class="delete-button" onclick="ToDoList.splice(${i},1); renderToDoList();">Delete</button>`
        ; //generating the html
        todoHtml+=html;
        
    }
    document.querySelector('.js-ToDo-List')
        .innerHTML=todoHtml;
  
}
function addToDo(){
    const inputElement=document.querySelector('.js-todo-input');
    const name=inputElement.value;
    const dateInputEle=document.querySelector('.js-date-input');
    const dueDate=dateInputEle.value;
    ToDoList.push({
        //name:name, //if the property & value has the same name
        //dueDate:dueDate //then we can use the shorthand property method
        name,
        dueDate
    });
    //console.log(ToDoList);
    inputElement.value='';
    renderToDoList();
}
function handleEnter(event){
    if(event.key==='Enter'){
        addToDo();
    }
}