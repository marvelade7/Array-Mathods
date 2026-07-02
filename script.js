const allItems = [];

const addItem = () => {
    const userItem = document.getElementById("item").value;
    console.log(userItem);
    if (userItem.trim() === "") {
        alert("Fill the inputs");
    } else {
        allItems.push(userItem);
        // console.log(allItems);
        showItems()
        console.log(allItems);
        document.getElementById("item").value = "";
    }
};

const deleteItem = (index) => {
    const confirmDelete = confirm('Are you sure you want to delete?') 
    console.log(confirmDelete);
    if (confirmDelete) {
        allItems.splice(index, 1);
        showItems()
    } else {
        showItems()
    }
};

function showItems() {
    displayItems.innerHTML = ''
    // for (let i = 0; i < allItems.length; i++) {
    //     displayItems.innerHTML += `
    //             <p>${i + 1}. ${allItems[i]}</p>
    //             <button onclick='deleteItem(${i})'>Delete</button>
    //             <button onclick='editItem(${i})'>Edit</button>
    //         `;
    // }

    allItems.map((info, i) => {
        displayItems.innerHTML += `
            <p>${i + 1}. ${allItems[i]}</p>
            <button onclick='deleteItem(${i})'>Delete</button>
            <button onclick='editItem()'>Edit</button>
    `;
    })
}