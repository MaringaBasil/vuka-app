import PropTypes from 'prop-types';

const participantsShape = PropTypes.shape({
  joined: PropTypes.number.isRequired,
  total: PropTypes.number.isRequired,
});

export const taskShape = PropTypes.shape({
  title: PropTypes.string.isRequired,
  location: PropTypes.string.isRequired,
  color: PropTypes.string,
  bg: PropTypes.string,
  icon: PropTypes.node,
  label: PropTypes.string,
  featured: PropTypes.bool,
  tags: PropTypes.arrayOf(PropTypes.string),
  date: PropTypes.string,
  time: PropTypes.string,
  participants: participantsShape.isRequired,
});

export const TaskCardPropTypes = {
  task: taskShape.isRequired,
  darkMode: PropTypes.bool,
  onClick: PropTypes.func,
};

