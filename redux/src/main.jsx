import {createRoot} from 'react-dom/client';
import App from './components/app';
const root = createRoot(document.getElementById("root"));
import store from './store';
import {Provider} from 'react-redux'

root.render(
<Provider store={store}>
<App/>
</Provider>
)