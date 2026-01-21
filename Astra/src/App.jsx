import { Routes, Route } from 'react-router-dom';
import Login from './login.jsx';
import Landing from './Landing.jsx';
import Signup from './Signup.jsx';
import GymDetails from './Details';
import UpdatePassword from './Updatepassword.jsx';
import Dashboard from './Dashboard.jsx';
import AdminProfile from './AdminProfile.jsx';
import SalesReport from './SalesReport.jsx';
import Packageplan from './Packageplan.jsx';
import Forgotpassword from './Forgetpassword.jsx';
import Registration from './Registration.jsx';
import ActiveMember from './Activemember.jsx';

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/details" element={<GymDetails />} />
            <Route path="/updatepassword" element={<UpdatePassword />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/adminprofile" element={<AdminProfile />} />
            <Route path="/salesreport" element={<SalesReport />} />
            <Route path="/Packageplan" element={<Packageplan />} />
            <Route path="/Forgotpassword" element={<Forgotpassword />} />
            <Route path="/Registration" element={<Registration />} />
            <Route path="/Landing" element={<Landing />} />
            <Route path="/Activemember" element={<ActiveMember />} />

        </Routes>
    )
}
export default App;

