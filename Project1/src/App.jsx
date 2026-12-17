
import './css/App.css'
import Header from './Header'
import X from './Login' //Tamamının importu
import { users } from './Login' //users nesnesinin importu 
import Course from './Course'
import { courses } from './Data'


function App() {

  return (
    <div>
      <Header>
      </Header>
      <div className='course-main'>
      {
        //Dizinin içindeki elemanları tek tek dolaşıyor.
        courses.map((course) => (
          <Course key={course.id} course={course} />
          /*- Soldaki course: Gönderdiğimiz prop'un adı.
            - Sağdaki {course}: JavaScript değişkenimiz. 
            Yani map'in o an işlediği ders nesnesini Course component'ine gönderiyoruz.*/
        ))
      }
      </div></div>
  )
}

export default App
