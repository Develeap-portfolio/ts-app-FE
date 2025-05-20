export enum NotificationType {
  SUCCESS = 'success',
  ERROR = 'error',
  INFO = 'info',
  WARNING = 'warning'
}

interface NotificationProps {
  message: string;
  type: NotificationType;
  duration?: number;
}

export class Notification {
  private static container: HTMLDivElement | null = null;
  
  private static createContainer(): HTMLDivElement {
    if (this.container) return this.container;
    
    const container = document.createElement('div');
    container.className = 'notification-container';
    container.style.position = 'fixed';
    container.style.top = '20px';
    container.style.right = '20px';
    container.style.zIndex = '1000';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '10px';
    
    document.body.appendChild(container);
    this.container = container;
    
    return container;
  }
  
  static show({ message, type, duration = 3000 }: NotificationProps): void {
    const container = this.createContainer();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.backgroundColor = this.getBackgroundColor(type);
    notification.style.color = '#fff';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '4px';
    notification.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    notification.style.marginBottom = '10px';
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(40px)';
    notification.style.transition = 'all 0.3s ease';
    
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
      </div>
    `;
    
    // Add to DOM
    container.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close') as HTMLButtonElement;
    closeBtn.style.background = 'none';
    closeBtn.style.border = 'none';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.float = 'right';
    closeBtn.style.fontSize = '20px';
    closeBtn.style.lineHeight = '1';
    
    const close = () => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(40px)';
      setTimeout(() => {
        if (container.contains(notification)) {
          container.removeChild(notification);
        }
      }, 300);
    };
    
    closeBtn.addEventListener('click', close);
    
    // Auto close after duration
    if (duration > 0) {
      setTimeout(close, duration);
    }
  }
  
  private static getBackgroundColor(type: NotificationType): string {
    switch (type) {
      case NotificationType.SUCCESS:
        return '#28a745';
      case NotificationType.ERROR:
        return '#dc3545';
      case NotificationType.INFO:
        return '#17a2b8';
      case NotificationType.WARNING:
        return '#ffc107';
      default:
        return '#6c757d';
    }
  }
  
  static success(message: string, duration?: number): void {
    this.show({ message, type: NotificationType.SUCCESS, duration });
  }
  
  static error(message: string, duration?: number): void {
    this.show({ message, type: NotificationType.ERROR, duration });
  }
  
  static info(message: string, duration?: number): void {
    this.show({ message, type: NotificationType.INFO, duration });
  }
  
  static warning(message: string, duration?: number): void {
    this.show({ message, type: NotificationType.WARNING, duration });
  }
}
