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
} from "antd";
import { Plus } from "lucide-react";

const App = () => {
  const [open, setOpen] = useState(false);
  const [timer, setTimer] = useState(new Date().toLocaleTimeString());

  const handleAddTask = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const createTask = (value) => {
    console.log(value);
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="bg-gray-200 h-screen overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 h-[60px] fixed top-0 left-0 w-full z-50 
        bg-gradient-to-r from-purple-600/80 via-pink-500/70 to-blue-600/80 
        backdrop-blur-lg shadow-lg">
        <div className="flex justify-center items-center">
          <button className="w-10 h-10 bg-[radial-gradient(circle_at_center,_#30cfd0_0%,_#330867_50%,_hsl(266.1,_74.80170088804681%,_42.53288755875942%)_100%)] rounded-full text-white font-bold">
            Pl
          </button>
          <h1 className="ml-px text-xl font-semibold text-white">anner</h1>
        </div>
        <div className="flex justify-center items-center gap-6">
          <h1 className="text-2xl font-bold lg:block hidden text-white">
            {timer}
          </h1>
          <DatePicker className="rounded-md shadow-sm" />
          <button
            onClick={handleAddTask}
            className="hover:scale-105 transition transform duration-75 items-center justify-center py-2 px-3 rounded-lg bg-gradient-to-br from-blue-500 via-violet-400 to-blue-600 text-white flex gap-1 font-medium text-sm shadow-md"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </nav>

      {/* Middle Section - horizontal scroll */}
      <section className="fixed left-0 w-full top-[60px] h-[calc(100vh-120px)] overflow-x-auto overflow-y-hidden p-6 flex gap-6">
        {/* Highest */}
        <div className="min-w-[320px] lg:min-w-[380px] h-full flex-shrink-0">
          <Badge.Ribbon
            text="Highest"
            className="!bg-gradient-to-br !from-rose-600 !via-pink-500 !to-rose-600 !font-medium !z-[2000] "
          />
          <div className="bg-white/70 backdrop-blur-lg rounded-xl h-full overflow-auto p-6 space-y-6 shadow-xl">
            <div className="flex flex-col gap-6">
              {Array(10)
                .fill(0)
                .map((item, index) => (
                  <Card
                    hoverable
                    key={index}
                    className="bg-white/90 backdrop-blur-md rounded-lg shadow-md"
                  >
                    <Card.Meta
                      title="Upload new video on YouTube"
                      description="we are here to learn how this works"
                    />
                    <div className="mt-4 flex items-center justify-between gap-4 w-full flex-wrap">
                      {/* Left side: Tags */}
                      <div className="flex items-center gap-2 min-w-0">
                        <Tag className="truncate">Pending</Tag>
                        <Tag className="!bg-rose-500 !border-rose-500 !text-white cursor-pointer">
                          Delete
                        </Tag>
                      </div>

                      {/* Right side: Select */}
                      <Select
                        size="small"
                        placeholder="Change status"
                        className="min-w-[120px] flex-shrink-0"
                      >
                        <Select.Option value="pending">Pending</Select.Option>
                        <Select.Option value="inprogress">
                          Inprogress
                        </Select.Option>
                        <Select.Option value="completed">
                          Completed
                        </Select.Option>
                      </Select>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        </div>

        {/* Medium */}
        <div className="min-w-[320px] lg:min-w-[380px] h-full flex-shrink-0">
          <Badge.Ribbon
            text="Medium"
            className="!bg-gradient-to-br !from-indigo-600 !via-blue-500 !to-indigo-600 !font-medium !z-[2000]"
          />
          <div className="bg-white/70 backdrop-blur-lg rounded-xl h-full overflow-auto p-6 shadow-xl"></div>
        </div>

        {/* Lowest */}
        <div className="min-w-[320px] lg:min-w-[380px] h-full flex-shrink-0">
          <Badge.Ribbon
            text="Lowest"
            className="!bg-gradient-to-br !from-amber-600 !via-orange-400 !to-amber-600 !font-medium !z-[2000]"
          />
          <div className="bg-white/70 backdrop-blur-lg rounded-xl h-full overflow-auto p-6 shadow-xl"></div>
        </div>

        {/* Completed */}
        <div className="min-w-[320px] lg:min-w-[380px] h-full flex-shrink-0">
          <Badge.Ribbon
            text="Completed"
            className="!bg-gradient-to-br !from-green-600 !via-green-500 !to-green-600 !font-medium !z-[2000]"
          />
          <div className="bg-white/70 backdrop-blur-lg rounded-xl h-full overflow-auto p-6 shadow-xl"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex items-center justify-between px-8 h-[60px] fixed bottom-0 left-0 w-full 
        bg-gradient-to-r from-purple-600/80 via-pink-500/70 to-blue-600/80 
        backdrop-blur-lg shadow-lg text-white z-50">
        <div className="flex justify-between items-center gap-4 flex-wrap">
          <h1 className="text-lg lg:text-2xl font-bold">Total task : 22</h1>
          <h1 className="text-lg lg:text-2xl font-bold">Total task : 22</h1>
          <h1 className="text-lg lg:text-2xl font-bold">Total task : 22</h1>
          <h1 className="text-lg lg:text-2xl font-bold">Total task : 22</h1>
        </div>
        <a href="#" className="hover:underline font-medium">Pavan Birari</a>
      </footer>

      {/* Modal */}
      <Modal
        open={open}
        footer={null}
        onCancel={handleClose}
        maskClosable={false}
      >
        <h1 className="text-xl font-semibold mb-4">Add new task</h1>
        <Form onFinish={createTask} layout="vertical">
          <Form.Item name="title" rules={[{ required: true }]}>
            <Input placeholder="Enter your task here." />
          </Form.Item>
          <Form.Item name="description" rules={[{ required: true }]}>
            <Input.TextArea
              placeholder="Enter your task description."
              rows={5}
            />
          </Form.Item>
          <Form.Item name="priority" rules={[{ required: true }]}>
            <Select placeholder="Select task priority">
              <Select.Option value="highest">Highest</Select.Option>
              <Select.Option value="medium">Medium</Select.Option>
              <Select.Option value="lowest">Lowest</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Button htmlType="submit" type="primary" size="large">
              Create Task
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default App;
