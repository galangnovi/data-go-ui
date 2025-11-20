import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './pages/login'
import Home from './pages/home'
import MainLayout from './lib/layout'
import DetailPage from './pages/detailPage'
import { AuthProvider } from './contex/authProvider'
import PrivateRoute from './lib/privateRoute'
import SettingLayout from './lib/settingLayout'
import History from './pages/history'
import Setting from './pages/setting'
import { ToastContainer } from './utility/toastHelper'

function App() {

  return (
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/' element={
          <PrivateRoute>
            <MainLayout>
              <Home/>
            </MainLayout>
          </PrivateRoute>
          }/>
        <Route path='/detail/:id' element={
          <PrivateRoute>
            <MainLayout>
              <DetailPage/>
            </MainLayout>
          </PrivateRoute>
          }/>
      <Route path='/setting' element={
          <PrivateRoute>
            <SettingLayout>
              <Setting/>
            </SettingLayout>
          </PrivateRoute>
          }/>
      <Route path='/history' element={
          <SettingLayout>
              <History/>
          </SettingLayout>
          }/>
      </Routes>
      <ToastContainer />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
