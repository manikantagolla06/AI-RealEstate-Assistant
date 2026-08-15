agent_sessions = {}


def get_session(user_id):

    if user_id not in agent_sessions:

        agent_sessions[user_id] = {
            "location": None,
            "budget": None,
            "bhk": None,
            "building_status": None
        }

    return agent_sessions[user_id]