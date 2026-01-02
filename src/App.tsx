import {useReducer, useEffect, useMemo} from "react"
import Form from "./components/Form"
import { activityReducer, initialState } from "./reducers/activityReducers"
import ActivityList from "./components/ActivityList";
import CalorieTracker from "./components/CalorieTracker";

function App() {

  const [state, dispatch] = useReducer(activityReducer, initialState);

  useEffect(() => {
    localStorage.setItem('activities', JSON.stringify(state.activities));
  }, [state.activities]);

  const canRestarApp = () => useMemo(() => state.activities.length>0 , [state.activities] )

  return (
    <>
     <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-center text-lg font-bold text-white uppercase">Contador de Calorias</h1>
          <button className="bg-gray-800 hover:bg-gray-700 p-2 font-bold uppercasetext text-white cursor-pointer rounded-lg text-sm disabled:opacity-10"
          disabled={!canRestarApp()}
          onClick={() => dispatch({ type: 'reset-app' })}>
            Reinicar App
          </button>
         </div>
     </header>

     <section className="bg-lime-400 px-5 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl font-bold text-white mb-5">Bienvenido al contador de calorías</h2>
          <p className="text-center text-white"></p>
          <Form 
            dispatch={dispatch}
            state={state}
            
          />
        </div>
         
     </section>
        
      <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
          <CalorieTracker
          activities={state.activities}/>
          
          </div>
      </section>
      <section className="max-w-4xl mx-auto py-10">
          <ActivityList 
            activities={state.activities}
            dispatch={dispatch}
          />
      </section>
     
    </>
  )
}

export default App
