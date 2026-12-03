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

export type UserProfile = {
  name: string;
  role: string;
  department: string;
  employeeId: string;
  email: string;
};

const DEFAULT_PROFILE: UserProfile = {
  name: "Alex Morgan",
  role: "Operations Lead",
  department: "Product & Delivery",
  employeeId: "TF-1024",
  email: "alex.morgan@taskflow.app",
};

type TaskFlowContextType = {
  tasks: Task[];
  attendance: AttendanceRecord[];
  profile: UserProfile;
  isLoaded: boolean;

  addTask: (title: string) => void;
  changeTaskStatus: (id: number, status: TaskStatus) => void;
  deleteTask: (id: number) => void;

  markAttendance: (date: string, status: AttendanceStatus) => void;
  removeAttendance: (id: number) => void;

  updateProfile: (nextProfile: UserProfile) => void;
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
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("taskflow-tasks");
      const savedAttendance = localStorage.getItem(
        "taskflow-attendance"
      );
      const savedProfile = localStorage.getItem("taskflow-profile");

      if (savedTasks) {
        setTasks(withUniqueIds(JSON.parse(savedTasks) as Task[]));
      }

      if (savedAttendance) {
        setAttendance(
          withUniqueIds(JSON.parse(savedAttendance) as AttendanceRecord[])
        );
      }

      if (savedProfile) {
        const parsed = JSON.parse(savedProfile) as Partial<UserProfile>;
        setProfile({ ...DEFAULT_PROFILE, ...parsed });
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

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(
        "taskflow-profile",
        JSON.stringify(profile)
      );
    }
  }, [profile, isLoaded]);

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

  const updateProfile = (nextProfile: UserProfile) => {
    setProfile({
      name: nextProfile.name.trim() || DEFAULT_PROFILE.name,
      role: nextProfile.role.trim() || DEFAULT_PROFILE.role,
      department: nextProfile.department.trim() || DEFAULT_PROFILE.department,
      employeeId: nextProfile.employeeId.trim() || DEFAULT_PROFILE.employeeId,
      email: nextProfile.email.trim() || DEFAULT_PROFILE.email,
    });
  };

  return (
    <TaskFlowContext.Provider
      value={{
        tasks,
        attendance,
        profile,
        isLoaded,
        addTask,
        changeTaskStatus,
        deleteTask,
        markAttendance,
        removeAttendance,
        updateProfile,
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
