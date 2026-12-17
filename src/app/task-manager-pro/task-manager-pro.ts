import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface task{
  id:number;
  title:string;
  description:string;
  category:string;
  priority:string;
  dueDate:Date;
  status:string;
  createdAt:Date;
  completedAt?:Date
}
@Component({
  imports: [CommonModule,FormsModule],
  selector: 'app-task-manager-pro',
  styleUrl: './task-manager-pro.css',
  templateUrl: './task-manager-pro.html',
})
export class TaskManagerPro {

  tasks:task[]=[
{
    id: 1,
    title: 'Complete Angular Assignment',
    description: 'Finish the Task Manager application with all requirements',
    category: 'education',
    priority: 'high',
    dueDate: new Date('2026-11-20'),
    status: 'completed',
    createdAt: new Date('2026-11-15')
  },
  {
    id: 2,
    title: 'Buy Groceries',
    description: 'Milk, bread, biscuits and vegetables',
    category: 'shopping',
    priority: 'medium',
    dueDate: new Date('2026-11-18'),
    status: 'completed',
    createdAt: new Date('2026-11-16')
  },
  {
    id: 3,
    title: 'Team Meeting',
    description: 'Discuss Q1 project roadmap',
    category: 'work',
    priority: 'high',
    dueDate: new Date('2026-11-19'),
    status: 'completed',
    createdAt: new Date('2026-11-17')
  },
  {
    id: 4,
    title: 'Complete TypeScript Practice',
    description: 'Practice interfaces, arrays and functions',
    category: 'education',
    priority: 'high',
    dueDate: new Date('2026-11-21'),
    status: 'completed',
    createdAt: new Date('2026-11-18')
  },
  {
    id: 5,
    title: 'Morning Exercise',
    description: 'Complete 30 minutes of running and exercise',
    category: 'health',
    priority: 'medium',
    dueDate: new Date('2026-11-20'),
    status: 'completed',
    createdAt: new Date('2026-11-19')
  },
  {
    id: 6,
    title: 'Pay Electricity Bill',
    description: 'Pay electricity and internet bills',
    category: 'finance',
    priority: 'urgent',
    dueDate: new Date('2026-11-21'),
    status: 'completed',
    createdAt: new Date('2026-11-19')
  },
  {
    id: 7,
    title: 'Organize Workspace',
    description: 'Clean desk and organize study materials',
    category: 'personal',
    priority: 'low',
    dueDate: new Date('2026-11-22'),
    status: 'completed',
    createdAt: new Date('2026-11-20')
  },
  {
    id: 8,
    title: 'Read Programming Book',
    description: 'Complete 20 pages of programming concepts',
    category: 'education',
    priority: 'medium',
    dueDate: new Date('2026-11-22'),
    status: 'completed',
    createdAt: new Date('2026-11-20')
  },
  {
    id: 9,
    title: 'Complete Dashboard Design',
    description: 'Build responsive dashboard with statistics cards',
    category: 'work',
    priority: 'high',
    dueDate: new Date('2026-11-28'),
    status: 'in-progress',
    createdAt: new Date('2026-11-22')
  },
  {
    id: 10,
    title: 'Learn Angular Routing',
    description: 'Practice routerLink, routing and router-outlet',
    category: 'education',
    priority: 'urgent',
    dueDate: new Date('2026-12-05'),
    status: 'pending',
    createdAt: new Date('2026-11-23')
  }
  ];

  // Dropdown Options 

  Categories:string[]=['work','personal','shopping','health','finance','education','other'];

  priorities:string[]=['low','medium','high','urgent'];
  statuses:string[]=['pending','in-Progress','completed','cancelled'];

  //form Data 

  newTask:{
    title:string,
    description:string,
    category:string,
    priority:string,
    dueDate:string |Date,
    status:string
  }=
  {
    title:'',
    description:'',
    category:'',
    priority:'medium',
    dueDate:'',
    status:'pending'
  }

 

// Search functionality
  searchText:string="";

// add task model
  showAddtaskModal:boolean=false;

// open add task model 

openAddTaskModal(){
  this.showAddtaskModal=true
}

// Close Add Task Modal
closeAddTaskModal(){
  this.showAddtaskModal=false
}


// filter control

  filterStatus:string='all';
  filterCategory:string='all';
  filterPriority:string='all';
  showCompleted:boolean=true
 


getCompletedTaskCounts():number{
  return this.tasks.filter(task =>task.status==='completed').length
}
getPendingTaskCounts():number{
  return this.tasks.filter(task =>task.status==='pending').length
}
getoverDueTaskCounts():number{
  const today=new Date();
  today.setHours(0,0,0,0);
  return this.tasks.filter(task =>new Date(task.dueDate)>today && task.status != 'completed').length;
}


getCompletionRate():number{
  if(this.tasks.length == 0) return 0;
  return Math.round((this.getCompletedTaskCounts() / this.tasks.length) * 100)
}


getProductivityLevel():string{
  const rate=this.getCompletionRate();
  if (rate>=80) return 'Excellent';
  if (rate>=60) return 'good';
  if (rate>=40) return 'need-improvement';
  return 'poor';  

}


onFieldFocus(field:string):void{

}
onFieldBlur(field:string):void{

}

AddTask():void{
  if(!this.newTask.title||!this.newTask.category||!this.newTask.dueDate){
    return;
  }
  const task:task={
    id:Date.now(),
    title:this.newTask.title,
    description:this.newTask.description,
    category:this.newTask.category,
    priority:this.newTask.priority,
    dueDate:new Date(this.newTask.dueDate),
    status:this.newTask.status,
    createdAt:new Date()
  }
  this.tasks.push(task);
  this.clearForm();
  this.closeAddTaskModal();

}
clearForm():void{
    this.newTask={
      title:'',
      description:'',
      category:'',
      priority:'medium',
      dueDate:'',
      status:'pending'
   } 
}

getFilteredTask():task[]{
  let filtered=[...this.tasks];

  if(this.filterStatus!=='all'){
    filtered=filtered.filter(task=>task.status===this.filterStatus)
  }
  if(this.filterCategory!=='all'){
    filtered=filtered.filter(task=>task.category===this.filterCategory)
  }
  if(this.filterPriority!=='all'){
    filtered=filtered.filter(task=>task.priority===this.filterPriority)
  }
  if(!this.showCompleted){
    filtered=filtered.filter(task=>task.status!=='completed')
  }

  if(this.searchText.trim()!==''){
    const search=this.searchText.toLowerCase().trim();
    filtered=filtered.filter(task=>
      task.title.toLowerCase().includes(search)||
      task.description.toLowerCase().includes(search)||
      task.status.toLowerCase().includes(search)||
      task.priority.toLowerCase().includes(search)||
      task.category.toLowerCase().includes(search)
    )
  }
  return filtered;
}


toggleTaskCompleted(id:number):void{
  const task=this.tasks.find(t=>t.id===id)
  if(task){
    if(task.status==='completed'){

      task.status='pending';
      delete task.completedAt
    }
    else{
      task.status='completed';
      task.completedAt=new Date()
  }
  }
}

isOverDue(task:task):boolean{
  const today=new Date();
  today.setHours(0,0,0,0);
  return new Date(task.dueDate)< today && task.status !=='completed';
}

deleteTask(id:number):void{
  const index=this.tasks.findIndex(task => task.id===id);
  if(index!=-1){
    this.tasks.splice(index,1)
  }

}

}
