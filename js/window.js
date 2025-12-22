
let openPopupAmount = 5;

class PopupWindow {
    constructor(title, description) {
        this.title = title;
        this.description = description;

    }

    open() {

        // get random position
        const x = Math.floor(Math.random() * (window.innerWidth ));
        const y = Math.floor(Math.random() * (window.innerHeight ));

        const container = document.createElement("div");
        container.style.position = "fixed";
        container.style.left = x + "px";
        container.style.top = y + "px";
        container.style.transform = "translate(-50%, -50%)";
     
        container.style.backgroundColor = "white";
        container.style.border = "2px solid blue";
        container.style.zIndex = "1000";
        container.style.padding = "10px";
        container.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.5)";
        container.style.zIndex = 1000 + openPopupAmount;

        const titleElem = document.createElement("h2");
        titleElem.innerText = this.title;
        container.appendChild(titleElem);
        const descriptionElem = document.createElement("p");
        descriptionElem.innerText = this.description;
        container.appendChild(descriptionElem);
        const closeButton = document.createElement("button");
        closeButton.innerText = "Close";
        closeButton.style.marginTop = "10px";
        closeButton.onclick = () => {
            document.body.removeChild(container);
            
        };
        container.appendChild(closeButton);
        document.body.appendChild(container);

        openPopupAmount += 1;
    }

    dra
}

