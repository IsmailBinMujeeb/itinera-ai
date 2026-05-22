import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from './pages/login';
import Register from './pages/register';
import ProtectedRoute from './components/Protected';
import NewTrip from './pages/newtrip';
import MyTrips from './pages/mytrips';
import Trip from './pages/trip';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/newtrip"
                    element={
                        <ProtectedRoute>
                            <NewTrip />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/mytrips"
                    element={
                        <ProtectedRoute>
                            <MyTrips />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/trip/:tripId"
                    element={
                        <ProtectedRoute>
                            <Trip />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
