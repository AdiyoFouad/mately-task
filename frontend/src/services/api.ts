import axios from 'axios';

//const API_BASE = 'http://192.168.96.1:3000/api';
const API_BASE = 'https://mately-task.onrender.com/api';

export interface Task {
    _id: string;
    title: string;
    status: 'todo' | 'in_progress' | 'done';
    createdAt: string;
    createdAtFormatted? : string;
}

export const api = {
    getTasks: async (after?: string): Promise<Task[]> => {
        const url = after ? `${API_BASE}/tasks?after=${after}` : `${API_BASE}/tasks`;
        //console.log('Fetching tasks after:', after);
        const { data } = await axios.get(url);
        return data;
    },
    simulateTasks: async (): Promise<void> => {
        await axios.post(`${API_BASE}/tasks/simulate`);
    }
};
