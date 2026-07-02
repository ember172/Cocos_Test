import { _decorator, Component, error, find, instantiate, Node, Prefab, resources } from 'cc';
const { ccclass, property } = _decorator;


@ccclass('Test3')
export class Test3 extends Component {
    @property({type:Prefab})
    public image :Prefab = null;

    
    start() {

        // let node1 = instantiate(this.image);
        // let canvasNode = find("Canvas")
        // node1.setParent(canvasNode);
        // let path = "Prefabs/SpriteSplash";
        //  // resources.load(路径, 类型, 回调函数)
        // resources.load(path, Prefab, (err, prefab) => {
        //     if (err) {
        //         error("SpriteSplash 加载失败了: ", err.message);
        //         return;
        //     }
            
        //     console.log("SpriteSplash 预制体加载成功！");
        //     let bossNode = instantiate(prefab);
            
        //     // 动态生成的 UI 预制体，也必须挂载到 Canvas 下
        //     let canvasNode = find("Canvas");
        //     if (canvasNode) {
        //         canvasNode.addChild(bossNode); // 让 Canvas 收养这个 UI 节点
        //         // bossNode.setPosition(0, 0, 0); // 可选：重置一下相对坐标
        //     }
        // });


    }

    update(deltaTime: number) {
        
    }
}


