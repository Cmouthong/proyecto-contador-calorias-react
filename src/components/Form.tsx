import { useState, type Dispatch, useEffect } from "react"
import {v4 as uuidv4} from "uuid"
import { categories } from "../Data/categories"
import type { Activity } from "../type"
import type { activityActions, ActivityState } from "../reducers/activityReducers";

type FormProps = {
  dispatch: Dispatch<activityActions>;
  state: ActivityState
}

const initialState: Activity = {
  id: uuidv4(),
    category: 1,
    name: '',
    calories: 0
  }

export default function Form({dispatch, state}: FormProps) {

  const [activity, setActivity] = useState<Activity>(initialState);

  useEffect(() => {
    if (state.activeId) {
      const SelectActivity = state.activities.filter(stateActivity => stateActivity.id === state.activeId)[0];
      setActivity(SelectActivity);
    }
  }, [state.activeId]);

  const isValidActivity = () => {
    const {name, calories} = activity;
    return name.trim() !== '' && calories > 0;
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch({ type: 'save-activity', payload: { newActivity: activity } });

    setActivity({...initialState,
       id: uuidv4()
    }); // Reset form after submission
    
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 mx-auto bg-white p-10 rounded shadow-md">
        <div className="grid grid-cols-1 gap-4">
            <label htmlFor="category" className="font-bold">Categoria</label>
                <select
                  className="border-slate-300 p-2 rounded-lg w-full bg-white"
                  id="category"
                  value={activity.category}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setActivity({ ...activity, category: parseInt(e.target.value) })
                  }
                >
                {categories.map(category => (
                    <option key={category.id} value={category.id}>
                        {category.name}
                    </option>
                ))}
                </select>
        </div>

        <div className="grid grid-cols-1 gap-4"></div>
         <label htmlFor="name" className="font-bold">Actividad</label>
          <input type="text" 
          id="name" 
          // onchange se encarga de actualizar el estado de la actividad
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setActivity({ ...activity, name: e.target.value })
          }
          value={activity.name}
          placeholder="Ejercicio, comida, etc."
          className="border-slate-300 p-2 rounded-lg w-full bg-white" />
    
        <div className="grid grid-cols-1 gap-4"></div>
         <label htmlFor="calories" className="font-bold">Calorias</label>
          <input
            type="number"
            id="calories"
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setActivity({ ...activity, calories: parseInt(e.target.value) || 0 })
            }
            value={activity.calories === 0 ? '' : activity.calories}
            placeholder="Calorias consumidas"
            className="border-slate-300 p-2 rounded-lg w-full bg-white"/>

          <input type="submit" 
          className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10"
          value={activity.category === 1 ? 'Agregar comida' : 'Agregar ejercicio'}
          disabled={!isValidActivity()}
          />
    </form>
  )
}
