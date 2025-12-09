import './App.css';
import Greeting from './Greeting';
import UserCard from './UserCard';
import TaskList from './TaskList'; // Импортируем новый компонент

function App() {
  return (
    <div className="App">
      <Greeting />
      
      <UserCard
        name="Иван Иванов"
        role="Администратор"
        avatarUrl="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfVMhpKmVy_-iwfRLAiNiaDsIMa-2oEz7KTw&s"
        isOnline={true}
      />

      <TaskList /> {/* Добавляем список задач */}
    </div>
  );
}

export default App;