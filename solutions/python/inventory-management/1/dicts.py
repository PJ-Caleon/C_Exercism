"""Functions to keep track and alter inventory."""


def create_inventory(items):
    """Create a dict that tracks the amount (count) of each element on the `items` list.

    Parameters:
        items (list): Items to create an inventory from.

    Returns:
        dict: The inventory dictionary.
    """

# create_inventory(["coal", "wood", "wood", "diamond", "diamond", "diamond"])
# {"coal":1, "wood":2, "diamond":3}

# index 0, compared to other index, count how many match
# move to next index 1, repeat
# if index val is already in dictionary, skip

    item_list = []
    item_dict = {}

    # count how many the item occured in the list
    for item in items:
        count = 0
        if item not in item_list:
            for index in range(0, len(items)):
                if item == items[index]:
                    count += 1
            item_dict[item] = count
        item_list.append(item)
    return item_dict

def add_items(inventory, items):
    """Add or increment items in inventory using elements from the items `list`.

    Parameters:
        inventory (dict): Dictionary of existing inventory.
        items (list): List of items to update the inventory with.

    Returns:
        dict: The inventory updated with the new items.
    """
    all_items = []

    for item, count in inventory.items():
        all_items += [item] * count
    
    # Add new items
    all_items += items
    
    # Create inventory from combined list
    return create_inventory(all_items)

def decrement_items(inventory, items):
    """Decrement items in inventory using elements from the `items` list.

    Parameters:
        inventory (dict): Inventory dictionary.
        items (list): List of items to decrement from the inventory.

    Returns:
        dict: Updated inventory with items decremented.
    """

    # make a dictionary for the list using the create_inventory
    new_dict = create_inventory(items)

    # subtract current dictionary with the created dictionary
    old_key = inventory.keys()
    for key in old_key:
        if key not in new_dict.keys():
            break
        if inventory[key] - new_dict[key] < 0:
            inventory[key] = 0
        else: 
            inventory[key] = inventory[key] - new_dict[key]

    return inventory

def remove_item(inventory, item):
    """Remove item from inventory if it matches `item` string.

    Parameters:
        inventory (dict): Inventory dictionary.
        item (str): Item to remove from the inventory.

    Returns:
        dict: Updated inventory with item removed. Current inventory if item does not match.
    """

    inventory.pop(item, "not found")
    return inventory

def list_inventory(inventory):
    """Create a list containing only available (item_name, item_count > 0) pairs in inventory.

    Parameters:
        inventory (dict): An inventory dictionary.

    Returns:
        list[tuple]: List of key, value tuples from the inventory dictionary.
    """

    inventory_list = []

    for key in inventory:
        if inventory[key] != 0:
            inventory_list.append((key, inventory[key]))
    return inventory_list