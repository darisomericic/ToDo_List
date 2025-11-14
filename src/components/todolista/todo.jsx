    import styles from '../todolista/todo.module.css'
    import React from "react"
    import { useState } from "react";

    const ToDo = () => {
          // komponenter for listen
    const [tasks, setTasks] = useState([]); // liste over oppgaver 
    const [text, setText] = useState(''); // tekst for ny oppgave

    // funksjonen til å legge til oppgaver  
    const handleAdd = (e) => { // funksjon for å kunne legge til oppgaver
        if (e && e.preventDefault) e.preventDefault(); // forhindrer sideoppdatering
        const value = text.trim();  // fjerner unødvendig mellomrom i outputen 
        if (!value) return; // gjør ingenting hvis tomt
        const newTask = { id: Date.now(), text: value }; // lager ny oppgave med unik id
        setTasks(prev => [newTask, ...prev]); // legger til en ny oppgave etter hverandre 
        setText(''); // inputfeltet blir tømt etter sending 
    };
    // funksjonen til å slette oppgaver 
    const handleDelete = (id) => { // funksjon for å slette id-en til oppgaver man er ferdig med
    setTasks(prev => prev.filter(task => task.id !== id)); // sletter oppgaven med den spesifikke id-en
};
    
    
   return(
     <section className={styles.todoapp}>
        <div >
           <form onSubmit={handleAdd}>
             <h1>To Do Liste</h1>
            <input type="text"  value={text} onChange={e => setText(e.target.value)}placeholder="Legg til en oppgave..." />
            <button className={styles.submit} type='submit'>Legg til</button>
           </form>
             <ul>
                {tasks.length === 0 ? <section></section> : // visning hvis det ikke er noen oppgaver
                tasks.map(task => ( // viser oppgavene i listen
                    <li key={task.id}> 
                       <h3>{task.text}</h3>
                        <button className={styles.delete} onClick={() => handleDelete(task.id)}>Slett</button>
                    </li>
                ))
                
                }
             </ul>
             
        </div>
    </section>
   )
       
    }

export default ToDo 