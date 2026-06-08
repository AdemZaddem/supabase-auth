import { useAuthStore } from "../store/authStore"

const TaskPage = () => {
    const {user} = useAuthStore()
  return (
    <div>
      <p>Hello {user?.user_metadata.username}</p>
    </div>
  )
}

export default TaskPage