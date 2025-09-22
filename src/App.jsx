import React, { useEffect, useState } from "react";
import "animate.css";
import {
  Badge,
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  Modal,
  Select,
  Tag,
  Empty,
} from "antd";
import { Plus } from "lucide-react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { usePlanner } from "./store/usePlanner";
import { v4 as uuidv4 } from "uuid";
import '@ant-design/v5-patch-for-react-19';
const { confirm } = Modal;

const App = () => {
  const [open, setOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [timer, setTimer] = useState(new Date().toLocaleTimeString());
  const [filterDate, setFilterDate] = useState(null);

  const [form] = Form.useForm();

  const {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    deleteAllTasks,
    setTasks,
  } = usePlanner();

  // Timer
  useEffect(() => {
    const interval = setInterval(
      () => setTimer(new Date().toLocaleTimeString()),
      1000
    );
    return () => clearInterval(interval);
  }, []);

  // Open modal
  const handleAddTask = () => {
    setEditingTask(null);
    form.resetFields();
    setOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    form.setFieldsValue(task);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingTask(null);
    form.resetFields();
  };

  // Create/Update task
  const onFinish = (values) => {
    if (editingTask) {
      updateTask(editingTask.id, values);
    } else {
      addTask({
        ...values,
        id: uuidv4(),
        status: "pending",
        createdAt: new Date().toISOString(),
      });
    }
    handleClose();
  };

  // Drag & Drop
  const onDragEnd = (result) => {
    if (!result.destination) return;
    const sourceId = result.source.droppableId;
    const destId = result.destination.droppableId;

    const sourceTasks = tasks.filter(
      (t) =>
        t.priority === sourceId || (sourceId === "completed" && t.status === "completed")
    );

    const destTasks = tasks.filter(
      (t) =>
        t.priority === destId || (destId === "completed" && t.status === "completed")
    );

    // same column
    if (sourceId === destId) {
      const items = Array.from(sourceTasks);
      const [reordered] = items.splice(result.source.index, 1);
      items.splice(result.destination.index, 0, reordered);
      const newTasks = tasks.map((t) => items.find((i) => i.id === t.id) || t);
      setTasks(newTasks);
    } else {
      // move to another column
      const sourceClone = Array.from(sourceTasks);
      const [moved] = sourceClone.splice(result.source.index, 1);
      moved.priority = destId !== "completed" ? destId : moved.priority;
      moved.status = destId === "completed" ? "completed" : moved.status;
      const newTasks = tasks.map((t) => (t.id === moved.id ? moved : t));
      setTasks(newTasks);
    }
  };

  // Filter tasks by date
  const filterTasksByDate = (taskList) => {
    if (!filterDate) return taskList;
    const dateStr = filterDate.toDate().toDateString();
    return taskList.filter(
      (t) => new Date(t.createdAt).toDateString() === dateStr
    );
  };

  const getColumnTasks = (priority) =>
    filterTasksByDate(
      tasks.filter((t) =>
        priority === "completed"
          ? t.status === "completed"
          : t.priority === priority && t.status !== "completed"
      )
    );

  // Footer counts
  const pendingCount = tasks.filter((t) => t.status === "pending").length;
  const inProgressCount = tasks.filter((t) => t.status === "inprogress").length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;

  // Confirm Delete
  const confirmDelete = (id) => {
    confirm({
      title: "Delete this task?",
      onOk: () => deleteTask(id),
    });
  };

  const confirmDeleteAll = () => {
    if (tasks.length === 0) {
      Modal.info({
        title: "No tasks to delete",
        content: "There are no tasks available to delete.",
      });
      return;
    }

    confirm({
      title: "Delete ALL tasks?",
      onOk: () => deleteAllTasks(),
    });
  };

  // Define a mapping for badge colors
  const badgeGradient = {
    highest: "!bg-gradient-to-br !from-rose-600 !via-pink-500 !to-rose-600 !font-medium !z-[2000]",
    medium: "!bg-gradient-to-br !from-indigo-600 !via-blue-500 !to-indigo-600 !font-medium !z-[2000]",
    lowest: "!bg-gradient-to-br !from-amber-600 !via-orange-400 !to-amber-600 !font-medium !z-[2000]",
    completed: "!bg-gradient-to-br !from-green-600 !via-green-500 !to-green-600 !font-medium !z-[2000]",
  };

  return (
    <div className="bg-pink-200 h-screen overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 h-[60px] fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-purple-600/80 via-pink-500/70 to-blue-600/80 backdrop-blur-lg shadow-lg">
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 bg-gradient-to-br from-teal-400 to-indigo-700 rounded-full text-white font-bold">
            P1
          </button>
          <h1 className="text-xl font-semibold text-white">Task Tracker</h1>
        </div>
        <div className="flex items-center gap-4">
          <h1 className="text-white font-bold text-lg">{timer}</h1>
          <DatePicker onChange={setFilterDate} />
          <Button type="primary" onClick={handleAddTask} className="flex items-center gap-1">
            <Plus className="w-4 h-4" /> Add Task
          </Button>
          <Button danger onClick={confirmDeleteAll}>
            Delete All
          </Button>
        </div>
      </nav>

      {/* Task Columns */}
      <DragDropContext onDragEnd={onDragEnd}>
        <section className="fixed top-[60px] left-0 w-full h-[calc(100vh-120px)] p-6 flex gap-6 overflow-x-auto overflow-y-hidden">
          {["highest", "medium", "lowest", "completed"].map((priority) => (
            <Droppable droppableId={priority} key={priority}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="min-w-[320px] lg:min-w-[380px] h-full flex-shrink-0"
                >
                  <Badge.Ribbon
                    text={priority.charAt(0).toUpperCase() + priority.slice(1)}
                    className={badgeGradient[priority]}
                  />
                  <div className="bg-white/70 backdrop-blur-lg rounded-xl h-full overflow-auto p-4 shadow-xl flex flex-col gap-4">
                    {getColumnTasks(priority).length === 0 ? (
                      <div className="flex flex-col gap-4 h-full justify-center">
                        <Empty description="There is no task added." />
                        <Button type="primary" onClick={handleAddTask} className="flex items-center w-[40%] gap-1 mx-auto">
                          <Plus className="w-4 h-4" /> Add Task
                        </Button>
                      </div>


                    ) : (
                      getColumnTasks(priority).map((task, index) => (
                        <Draggable draggableId={task.id} index={index} key={task.id}>
                          {(provided) => (
                            <Card
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="bg-white/90 rounded-lg shadow-md"
                            >
                              <Card.Meta
                                title={task.title}
                                description={task.description}
                              />
                              <div className="mt-2 flex justify-between items-center gap-2 flex-wrap">
                                <Tag
                                  className="cursor-pointer"
                                  color={task.status === "completed" ? "green" : "blue"}
                                >
                                  {task.status}
                                </Tag>
                                <div className="flex gap-2">
                                  <Button size="small" onClick={() => handleEditTask(task)}>
                                    Edit
                                  </Button>
                                  <Button
                                    size="small"
                                    danger
                                    onClick={() => confirmDelete(task.id)}
                                  >
                                    Delete
                                  </Button>
                                </div>
                                <Select
                                  size="small"
                                  value={task.status}
                                  onChange={(val) => updateTask(task.id, { status: val })}
                                >
                                  <Select.Option value="pending">Pending</Select.Option>
                                  <Select.Option value="inprogress">Inprogress</Select.Option>
                                  <Select.Option value="completed">Completed</Select.Option>
                                </Select>
                              </div>
                            </Card>
                          )}
                        </Draggable>
                      ))
                    )}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </section>
      </DragDropContext>

      {/* Footer */}
      <footer className="flex justify-between items-center px-8 h-[60px] fixed bottom-0 left-0 w-full bg-gradient-to-r from-purple-600/80 via-pink-500/70 to-blue-600/80 backdrop-blur-lg shadow-lg text-white">
        <div className="flex gap-4 flex-wrap items-center">
          <span>Pavan Birari</span>

        </div>
        <div className="flex gap-4">
          <h1>Pending: {pendingCount}</h1>
          <h1>InProgress: {inProgressCount}</h1>
          <h1>Completed: {completedCount}</h1>
          <h1>Total: {tasks.length}</h1>
        </div>
      </footer>

      {/* Modal */}
      <Modal open={open} footer={null} onCancel={handleClose} maskClosable={false}>
        <h1 className="text-xl font-semibold mb-4">
          {editingTask ? "Edit Task" : "Add Task"}
        </h1>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          initialValues={editingTask || { priority: "highest" }}
        >
          <Form.Item name="title" rules={[{ required: true }]}>
            <Input placeholder="Task title" />
          </Form.Item>
          <Form.Item name="description" rules={[{ required: true }]}>
            <Input.TextArea placeholder="Task description" rows={5} />
          </Form.Item>
          <Form.Item name="priority" rules={[{ required: true }]}>
            <Select>
              <Select.Option value="highest">Highest</Select.Option>
              <Select.Option value="medium">Medium</Select.Option>
              <Select.Option value="lowest">Lowest</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              {editingTask ? "Update" : "Create"} Task
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
