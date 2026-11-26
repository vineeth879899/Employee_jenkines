export interface Employee {
    employeeId: number;
    name: string;
    email: string;
    phone: string;
    salary: number;
    joiningDate: string;
    isActive: boolean;
    departmentId: number;
    departmentName: string;
}

export interface CreateEmployee {
    name: string;
    email: string;
    phone: string;
    salary: number;
    joiningDate: string;
    isActive: boolean;
    departmentId: number;
}

export interface UpdateEmployee {
    name: string;
    email: string;
    phone: string;
    salary: number;
    joiningDate: string;
    isActive: boolean;
    departmentId: number;
}

export interface EmployeeFilter {
    search?: string;
    departmentId?: number;
    isActive?: boolean;
    minSalary?: number;
    maxSalary?: number;
    pageNumber?: number;
    pageSize?: number;
    sortBy?: string;
    sortDirection?: string;
}

export interface PagedResponse<T> {
    data: T[];
    totalRecords: number;
    pageNumber: number;
    pageSize: number;
    totalPages: number;
}