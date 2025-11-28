import { Outlet } from 'react-router';
import Header from '../components/Header.jsx';

function DefaultLayout() {
  return (
    <div>
      <Header />
      <div className="h-[calc(100vh-56px)] flex items-start bg-blue-200">
        <Outlet />
      </div>
    </div>
  );
}

export default DefaultLayout;
