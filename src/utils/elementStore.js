function ElementStore()
{
	this.elements = {};
}

ElementStore.prototype.addElement = function(id, element)
{
	this.elements[id] = element;
}

ElementStore.prototype.removeElement = function(id)
{
	delete this.elements[id];
}

Element.prototype.getElement = function(id)
{
	return this.elements[id];
}


// Declare and export ElementStore instances below...

var elementStore = new ElementStore();

export { elementStore };