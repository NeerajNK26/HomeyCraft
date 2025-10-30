import logo from './logo.svg';
//import './App.css';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import { Provider } from 'react-redux';
import store from './app/store';

import Routing from './components/Routes'


function App() {

  return (
    <div className="App">
    <Provider store={store}>
        {/* <ProfilePage/> */}
        {/* <ReviewForm/> */}
        {/* <UserLogin/> */}
        {/* <GotoProfile/> */}
        <Routing/>
    </Provider>
    </div>
  );
}

export default App;
