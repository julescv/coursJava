//recup elmement dom
const taskForm = document.querySelector('#taskForm');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');   

taskForm.addEventListener('submit', (event) => {
    event.preventDefault();

    addTask();
}
);
function addTask() {
    const taskTitle = taskInput.value.trim();
    if (taskTitle === '') {
        return;
    }
    //creer un element de liste
    const taskItem = document.createElement('li');
    //definir le contenu de l'element de liste + titre de la tache
    taskItem.textContent = taskTitle;
    //ajouter l'element de liste a la liste des taches
    taskList.appendChild(taskItem);
    //vider le champ de saisie
    taskInput.value = '';


}