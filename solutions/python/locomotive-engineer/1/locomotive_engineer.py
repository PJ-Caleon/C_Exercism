"""Functions which helps the locomotive engineer to keep track of the train."""


def get_list_of_wagons(*args):
    """Return a list of wagons, given an arbitrary amount of wagon numbers.

    Parameters:
        An arbitrary number of wagon numbers, unpacked.

    Returns:
        list: A list of wagon numbers.
    """
    return [*args]

def fix_list_of_wagons(each_wagons_id, missing_wagons):
    """Fix the list of wagons.

    Parameters:
        each_wagons_id (list[int]): The list of wagons.
        missing_wagons (list[int]): The list of missing wagons.

    Returns:
        list[int]: The corrected list of wagons.
    """
    # Get first two items from list 1
    item1_l1, item2_l1, *other_l1 = each_wagons_id

    # Insert list 2 to list 1
    first_item, *rest_item = other_l1
    modified_list_1 = [first_item] + missing_wagons + [*rest_item] + [item1_l1] + [item2_l1]
    
    return modified_list_1

def add_missing_stops(route, **stop_list):
    """Add missing stops to route dict.

    Parameters:
        route (dict): The dict of routing information.
        (dict): An arbitrary number of stops.

    Returns:
        dict: The updated route dictionary.
    """
    # tale values and placed in a list
    stop_stations = list(stop_list.values())
    
    # Stop dictionary
    stop_dict = {}
    stop_dict["stops"] = stop_stations

    # combine route list
    route_update = {**route, **stop_dict}

    return route_update

def extend_route_information(route, more_route_information):
    """Extend route information with more_route_information.

    Parameters:
        route (dict): The route information.
        more_route_information (dict): The extra route information.

    Returns:
        dict: The extended route information.
    """
    updated_route = {**route, **more_route_information}
    return updated_route

def fix_wagon_depot(wagons_rows):
    """Fix the list of rows of wagons.

    Parameters:
        wagons_rows (list[list[tuple]]): The list of rows of wagons.

    Returns:
        list[list[tuple]]: the list of rows of wagons.
    """

    wagon_fix = []
    for row in zip(*wagons_rows):
        wagon_fix.append(list(row))

    return wagon_fix