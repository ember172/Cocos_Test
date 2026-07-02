import { _decorator, Component, EventTouch, input, Input, Node, UITransform } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('TouchController')
export class TouchController extends Component {
    @property([Node])
    draggableNodes: Node[] = [];

    /** 当前正在拖拽的节点 */
    private _draggingNode: Node = null;

    onLoad() {
        // ★ 全局输入 —— 覆盖全部触摸区域，检测"点击失败"
        input.on(Input.EventType.TOUCH_START, this.onGlobalTouchStart, this);

        // ★ 节点输入 —— 只命中可拖拽节点，检测"点击成功" + 拖拽
        for (let i = 0; i < this.draggableNodes.length; i++) {
            const node = this.draggableNodes[i];
            node.on(Node.EventType.TOUCH_START, this.onNodeTouchStart, this);
            node.on(Node.EventType.TOUCH_MOVE, this.onNodeTouchMove, this);
            node.on(Node.EventType.TOUCH_END, this.onNodeTouchEnd, this);
            node.on(Node.EventType.TOUCH_CANCEL, this.onNodeTouchEnd, this);
        }
    }

    onDestroy() {
        input.off(Input.EventType.TOUCH_START, this.onGlobalTouchStart, this);

        for (let i = 0; i < this.draggableNodes.length; i++) {
            const node = this.draggableNodes[i];
            node.off(Node.EventType.TOUCH_START, this.onNodeTouchStart, this);
            node.off(Node.EventType.TOUCH_MOVE, this.onNodeTouchMove, this);
            node.off(Node.EventType.TOUCH_END, this.onNodeTouchEnd, this);
            node.off(Node.EventType.TOUCH_CANCEL, this.onNodeTouchEnd, this);
        }
    }

    // ==================== 全局输入事件 ====================

    onGlobalTouchStart(event: EventTouch) {
        //获取手指在屏幕的坐标
        var uiPos = event.getUILocation();
        
        var hit = false;

        for (let i = 0; i < this.draggableNodes.length; i++) {
            
            var uiTransform = this.draggableNodes[i].getComponent(UITransform);
            
            if(uiTransform && uiTransform.hitTest(uiPos)){
                hit = !hit;
            }
        }

        if (!hit) {
            console.log('[点击失败] 没有点中可拖拽节点');
        }
    }

    // ==================== 节点输入事件 ====================

    onNodeTouchStart(event: EventTouch) {
        this._draggingNode = event.currentTarget as Node;
        console.log(`[点击成功] 点中了: ${this._draggingNode.name}`);
    }

    onNodeTouchMove(_event: EventTouch) {
        if (!this._draggingNode) return;

        const delta = _event.getUIDelta();
        const pos = this._draggingNode.position;
        this._draggingNode.setPosition(pos.x + delta.x, pos.y + delta.y, pos.z);
    }

    onNodeTouchEnd(_event: EventTouch) {
        if (this._draggingNode) {
            console.log(`[结束拖拽] 释放了: ${this._draggingNode.name}`);
            this._draggingNode = null;
        }
    }

    
}
