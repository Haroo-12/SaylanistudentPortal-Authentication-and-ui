import React, { createContext, useContext, useState ,useEffect } from 'react'
import { supabase } from '../../SupabaseClient';
export let Modecontextchange = createContext();
const ModeContext = (props) => {
let [mode , setmode] = useState("signup")
let [userdata , setuserdata] = useState("")
const [image , setimage] = useState("")
let [status , setstatus] = useState(true)

    useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        seterror(error);
      } else {
        setuserdata(data.session);
      }
    //   setloading(false);
    };

    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setuserdata(session);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);
  return (
    <div>
      <Modecontextchange.Provider value={{mode ,setmode , userdata , setuserdata , image , setimage ,status ,setstatus }}>
{props.children}
      </Modecontextchange.Provider>
    </div>
  )
}

export default ModeContext
