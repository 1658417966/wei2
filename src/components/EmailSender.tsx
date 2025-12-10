import { useState } from 'react';
import { toast } from 'sonner';

interface EmailSenderProps {
  recipient: string;
  subject?: string;
  body?: string;
  onSendSuccess?: () => void;
}

export default function EmailSender({ 
  recipient, 
  subject = "预购咨询", 
  body = "",
  onSendSuccess 
}: EmailSenderProps) {
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: body
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    
    // 模拟邮件发送过程
    setTimeout(() => {
      // 构建邮件内容
      const fullSubject = `${subject} - ${formData.name || '客户咨询'}`;
      const fullBody = `来自: ${formData.name} <${formData.email}>\n\n${formData.message}`;
      
      // 在实际项目中，这里会调用后端API发送邮件
      // 由于是前端项目，我们使用mailto链接提供直接发送功能
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;
      
      // 显示成功提示
      toast.success('邮件已准备发送，请在打开的邮件客户端中确认发送！');
      
      // 尝试打开用户的邮件客户端
      window.open(mailtoUrl);
      
      setIsSending(false);
      
      // 调用成功回调
      if (onSendSuccess) {
        onSendSuccess();
      }
    }, 1500);
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="name">
            您的姓名
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
            placeholder="请输入您的姓名"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="email">
            您的邮箱
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
            placeholder="请输入您的邮箱地址"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="message">
            留言内容
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            required
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all resize-none"
            placeholder="请输入您的留言内容"
          />
        </div>
        
        <button
          type="submit"
          disabled={isSending}
          className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white font-medium py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          {isSending ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              发送中...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
              发送邮件
            </>
          )}
        </button>
      </form>
      
       <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4 space-y-2">
        <p>✉️ 邮件发送说明：</p>
        <p>1. 访客填写姓名、邮箱和留言内容后，点击"发送邮件"按钮</p>
        <p>2. 系统会自动打开访客电脑上的默认邮件客户端</p>
        <p>3. 访客确认信息后点击发送，邮件将直接发送至您的邮箱</p>
        <p className="mt-2">您也可以直接接收邮件至: <a href={`mailto:${recipient}`} className="text-blue-600 dark:text-blue-400 hover:underline">{recipient}</a></p>
      </div>
    </div>
  );
}