export interface Department {
    departmentId: number;
    departmentName: string;
    isActive: boolean;
    employeeCount: number;
}

export interface CreateDepartment {
    departmentName: string;
    isActive: boolean;
}

export interface UpdateDepartment {
    departmentName: string;
    isActive: boolean;
}