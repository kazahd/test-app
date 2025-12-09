function Greeting() {
  const userName = 'Айнура'; // можно вставить своё имя

  // Получаем текущий час
  const currentHour = new Date().getHours();

  // Определяем время суток
  let timeOfDay;
  if (currentHour < 12) {
    timeOfDay = 'Доброе утро';
  } else if (currentHour < 18) {
    timeOfDay = 'Добрый день';
  } else {
    timeOfDay = 'Добрый вечер';
  }

  return (
    <div className="greeting">
      <h1>{timeOfDay}, {userName}!</h1>
      <p>Рады видеть вас в нашем приложении.</p>
    </div>
  );
}

export default Greeting;