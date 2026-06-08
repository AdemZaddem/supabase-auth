import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { supabase } from './lib/supabase.ts'
import { useAuthStore } from './store/authStore.ts'
const {setUser,setSession,setLoading} = useAuthStore.getState()
supabase.auth.onAuthStateChange((_e,session)=>{
  setSession(session)
  setUser(session?.user ?? null)
  setLoading(false)
})
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)
