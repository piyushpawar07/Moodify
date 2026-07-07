
import FaceExpression from '../../Expressions/components/FaceExpression';
import Player from '../components/Player';
import Navbar from '../../shared/components/Navbar';

const Home = () => {
  return (
    <div style={{ overflow: 'hidden', height: '100vh' }}>
        <Navbar />
        <FaceExpression />
        <Player />
    </div>
  )
}

export default Home
