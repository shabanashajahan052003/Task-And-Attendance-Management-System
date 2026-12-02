
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type TaskStatus = "Pending" | "In Progress" | "Completed";

export type Task = {
  id: number;
  title: string;
  status: TaskStatus;
};

export type AttendanceStatus = "Present" | "Absent" | "Leave";

export type AttendanceRecord = {
  id: number;
  date: string;
  status: AttendanceStatus;
};

type TaskFlowContextType = {
  tasks: Task[];
  attendance: AttendanceRecord[];
  isLoaded: boolean;

  addTask: (title: string) => void;
  changeTaskStatus: (id: number, status: TaskStatus) => void;
  deleteTask: (id: number) => void;

  markAttendance: (date: string, status: AttendanceStatus) => void;
  removeAttendance: (id: number) => void;
};

const TaskFlowContext = createContext<
  TaskFlowContextType | undefined
>(undefined);

function withUniqueIds<T extends { id?: number }>(
  items: T[]
): (T & { id: number })[] {
  const seenIds = new Set<number>();
  return items.map((item, index) => {
    let id = typeof item.id === "number" ? item.id : Date.now() + index;
    while (seenIds.has(id)) {
      id += 1;
    }
    seenIds.add(id);
    return { ...item, id };
  });
}

export function TaskFlowProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("taskflow-tasks");
      const savedAttendance = localStorage.getItem(
        "taskflow-attendance"
      );

      if (savedTasks) {
        setTasks(withUniqueIds(JSON.parse(savedTasks) as Task[]));
      }

      if (savedAttendance) {
        setAttendance(
          withUniqueIds(JSON.parse(savedAttendance) as AttendanceRecord[])
        );
      }
    } catch (error) {
      console.error("Unable to load TaskFlow data:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        "taskflow-tasks",
        JSON.stringify(tasks)
      );
    }
  }, [tasks, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        "taskflow-attendance",
        JSON.stringify(attendance)
      );
    }
  }, [attendance, isLoaded]);

  const addTask = (title: string) => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      status: "Pending",
    };

    setTasks((previous) => [...previous, newTask]);
  };

  const changeTaskStatus = (
    id: number,
    status: TaskStatus
  ) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const deleteTask = (id: number) => {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  };

  const markAttendance = (
    date: string,
    status: AttendanceStatus
  ) => {
    setAttendance((previous) => {
      const existing = previous.find(
        (record) => record.date === date
      );

      if (existing) {
        return previous.map((record) =>
          record.date === date
            ? { ...record, status }
            : record
        );
      }

      return [
        ...previous,
        {
          id: Date.now(),
          date,
          status,
        },
      ];
    });
  };

  const removeAttendance = (id: number) => {
    setAttendance((previous) =>
      previous.filter((record) => record.id !== id)
    );
  };

  return (
    <TaskFlowContext.Provider
      value={{
        tasks,
        attendance,
        isLoaded,
        addTask,
        changeTaskStatus,
        deleteTask,
        markAttendance,
        removeAttendance,
      }}
    >
      {children}
    </TaskFlowContext.Provider>
  );
}

export function useTaskFlow() {
  const context = useContext(TaskFlowContext);

  if (!context) {
    throw new Error(
      "useTaskFlow must be used inside TaskFlowProvider"
    );
  }

  return context;
}
