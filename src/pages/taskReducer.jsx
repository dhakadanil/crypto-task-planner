
export const initialState = [];

export const   ACTION_TYPES = {
  ADD_TASK: 'ADD_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  SET_TASKS: 'SET_TASKS',
   EDIT_TASK: 'EDIT_TASK'
};

export function taskReducer(state, action) {
  switch (action.type) {
    case ACTION_TYPES.ADD_TASK:
      return [
        ...state,
        {
          id: action.payload.id || Date.now(),
          text: action.payload.text,
          cost: parseFloat(action.payload.cost) || 0,
          completed: false
        }
      ];

    case ACTION_TYPES.DELETE_TASK:
      return state.filter(task => task.id !== action.payload);

    case ACTION_TYPES.TOGGLE_TASK:
      return state.map(task =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case ACTION_TYPES.SET_TASKS:
      return Array.isArray(action.payload) ? action.payload : [];

    case ACTION_TYPES.EDIT_TASK:
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, 
            text:action.payload.text,
            cost:parseFloat(action.payload.cost) || 0
           }
          : task
      );
    default:
      return state;
  }
}
