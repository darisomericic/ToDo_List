//import logo from './logo.svg';
// import './App.css';
import style from './todo.module.css'



function App () {
  return (
    <section>
      <div>
        <h1>TO-DO LISTE</h1>
        <p>Her kan du legge til, fjerne og fullføre oppgaver.</p>
      </div>
      <div>
        <input type="text" id='taskInput' placeholder='Legg til en oppgave...' />
        <button id='btn'>
          <p>Legg til</p>
       </button>
      </div>

     <section>
      <ul className='todo-liste' id='todoList'>
        <li>Lage middag</li>
        <li>Ta ut hunden</li>
        <li>Vaske bilen</li>
        <li>Fikse sykkelen</li>
        <li>Henge med venner</li>
        <li>Gjøre lekser</li>
      </ul>
     </section>
    </section>

  )

}
  export default App;

