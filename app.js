    let task=[];

    document.addEventListener("DOMContentLoaded",()=>{
        const storedTask= JSON.parse(localStorage.getItem('task'))
        if(storedTask){
            storedTask.forEach(task=> task.push(task))
            updatetasklist();
            updateStats();
        }
    })

let confettiFired = false;


    const savetask=()=> {
        localStorage.setItem('task',JSON.stringify(task))
    }


    const addtask=()=> {
        const taskinput=document.getElementById('taskinput')
        const text= taskinput.value.trim();

        if(text){
            task.push({text: text, completed: false});
            taskinput.value = "";
        }
        updatetasklist();
        savetask();
        updateStats()
    }

    const toggleTaskComplete= (index)=> {
        task[index].completed = !task[index].completed;
        updatetasklist();
        updateStats();
        savetask();
    }

    const deleteTask=(index)=>{
        task.splice(index,1);
        updatetasklist();
        updateStats();
        savetask();
    }
    const editTask=(index)=>{
        const taskinput = document.getElementById("taskinput");
        taskinput.value= task[index].text;
        task.splice(index,1);
        updatetasklist();
        updateStats();
        savetask();
    }
    const updateStats=()=>{
        const completeTask= task.filter(task=> task.completed).length
        const totalTasks= task.length
        const progressBar = document.getElementById("progress");
    const numberDisplay = document.getElementById("number");

    if (totalTasks === 0) {
        // No tasks: reset progress bar and text
        progressBar.style.width = "0%";
        numberDisplay.innerText = "0/0";
    } else {
        // Calculate progress and update bar and text
        const progress = (completeTask / totalTasks) * 100;
        progressBar.style.width = `${progress}%`;
        numberDisplay.innerText = `${completeTask}/${totalTasks}`;
    }

         if (totalTasks > 0 && completeTask === totalTasks) {
        if (!confettiFired) {
            blastconfetti();
            confettiFired = true;  // Mark confetti as fired
        }
    } else {
        confettiFired = false;  // Reset if not all completed
    }
    }

    const updatetasklist=()=> { 
        const task_list=document.getElementById("task_list");
        task_list.innerHTML= "";

        task.forEach((tas, index) => {
            const listItem= document.createElement("li");

            listItem.innerHTML= `
        <div class="taskItem">
            <label class="task ${tas.completed ? "completed" : ""}">
                <input type="checkbox" class="checkbox" ${tas.completed ? "checked" : ""}/>
                <p>${tas.text}</p>
            </label>
            <div class="icon">
               <img src="media/edit2.png" onclick="editTask(${index})" width="30px" height="30px"/>
                <img src="media/bin.png" onclick="deleteTask(${index})" width="24px" height="24"/>
            </div>
        </div>
    `;

    const taskItemDiv = listItem.querySelector('.taskItem');
        const checkbox = listItem.querySelector('input[type="checkbox"]');

        
        checkbox.addEventListener("change", () => toggleTaskComplete(index));

        
        taskItemDiv.addEventListener('click', (e) => {
            if (e.target.closest('.icon')) return;  
    checkbox.checked = !checkbox.checked; 
            toggleTaskComplete(index);               
 });
        task_list.append(listItem);
   
   });
}

    document.getElementById("new_task").addEventListener('click',function(e){
        e.preventDefault();
        addtask();
    })

    const blastconfetti =()=>{
        const count = 200,
    defaults = {
        origin: { y: 0.7 },
    };

    function fire(particleRatio, opts) {
    confetti(
        Object.assign({}, defaults, opts, {
        particleCount: Math.floor(count * particleRatio),
        })
    );
    }

    fire(0.25, {
    spread: 26,
    startVelocity: 55,
    });

    fire(0.2, {
    spread: 60,
    });

    fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8,
    });

    fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.2,
    });

    fire(0.1, {
    spread: 120,
    startVelocity: 45,
    });
    }