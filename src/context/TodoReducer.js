export const ACTIONS = {
  ADD_TODO: 'ADD_TODO',
  TOGGLE_TODO: 'TOGGLE_TODO',
  DELETE_TODO: 'DELETE_TODO',
  CLEAR_DONE: 'CLEAR_DONE',
  REORDER_TODO: 'REORDER_TODO',
};

// Urutan bobot prioritas
const priorityWeight = { tinggi: 1, sedang: 2, rendah: 3 };

export const todoReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_TODO:
      const { text, priority, dueDate } = action.payload;
      if (!text.trim()) return state;
      
      const newState = [
        ...state,
        {
          id: Date.now().toString(),
          text: text.trim(),
          priority: priority || 'sedang',
          dueDate: dueDate || 'Tanpa tenggat',
          done: false,
        }
      ];
      // Sorting otomatis saat ditambah
      return newState.sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);

    case ACTIONS.TOGGLE_TODO:
      return state.map(t => t.id === action.id ? { ...t, done: !t.done } : t);
    case ACTIONS.DELETE_TODO:
      return state.filter(t => t.id !== action.id);
    case ACTIONS.CLEAR_DONE:
      return state.filter(t => !t.done);
    case ACTIONS.REORDER_TODO:
      return action.payload; // Untuk update urutan pas di-drag
    default:
      return state;
  }
};