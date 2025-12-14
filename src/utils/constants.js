export const UserRolesEnum = {
    ADMIN:"admin",
    PROJECT_ADMIN:"project_admin",
    MEMBER:"memeber"
}

export const AvailableUserRole = Object.values(UserRolesEnum)

export const TaskEnum = {
    TODO:"todo",
    IN_PROGRESS:"in_progress",
    DONE:"done"
}

export const AvailableTaskStatus = Object.values(TaskEnum)