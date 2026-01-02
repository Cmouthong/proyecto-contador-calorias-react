import type { Activity } from "../type"; 
import { categories } from "../Data/categories";
import { useMemo, type Dispatch } from "react";
import {PencilSquareIcon, XCircleIcon} from "@heroicons/react/24/outline";
import type { activityActions } from "../reducers/activityReducers";


type ActivityListProps = {
  activities: Activity[];
  dispatch: Dispatch<activityActions>
}

export default function ActivityList({activities, dispatch}: ActivityListProps) {
    
     const categoryName = useMemo(
        () => (category: Activity['category']) => {
            const found = categories.find(cat => cat.id === category);
            return found ? found.name : category;
        },
        []
    );

     const isEmpty = useMemo(() => activities.length === 0, [activities]);

  return (
    <>
        <h2 className="text-2xl font-bold mb-5">Lista de Actividades</h2>
        {isEmpty && (
            <p className="text-center text-gray-500">No hay actividades registradas.</p>
        )}
        <ul className="space-y-4">
            {activities.map(activity => (
            <li key={activity.id} className="px-6 py-10 bg-white mt-5 flex justify-between">
                <div className="space-y-2 relative">
                <div>
                    <h3 className="text-lg font-semibold">{activity.name}</h3>
                    <p className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${activity.category === 1 ? `bg-lime-500 `: `bg-orange-500`}`}>
                        {categoryName(activity.category)}</p>
                    <p className="font-black text-4xl text-lime-500">Calorías: {activity.calories}</p>
                </div>

                <div className ="flex gap-5 items-center">
                    <button
                        onClick={() => dispatch({ type: 'set-activeId', payload: { id: activity.id } })}>
                        <PencilSquareIcon 
                             className="h-8 w-8 text-gray-800"/>
                    </button>

                    <button
                        onClick={() => dispatch({ type: 'delete-activity', payload: { id: activity.id } })}>
                        <XCircleIcon 
                             className="h-8 w-8 text-red-500"/>
                    </button>
                    
                </div>

                </div>
            </li>
            ))}
        </ul>
    </>
  )
}
