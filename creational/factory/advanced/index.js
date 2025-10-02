class Button {
  render() {
    throw new Error('render() not implemented');
  }
}

class Checkbox {
  render() {
    throw new Error('render() not implemented');
  }
}

class WebButton extends Button {
  render() {
    return '<button class="btn">Submit</button>';
  }
}

class WebCheckbox extends Checkbox {
  render() {
    return '<input type="checkbox" class="checkbox" />';
  }
}

class MobileButton extends Button {
  render() {
    return 'TouchableOpacity[label=Submit]';
  }
}

class MobileCheckbox extends Checkbox {
  render() {
    return 'Switch[value=false]';
  }
}

class GuiFactory {
  createButton() {
    throw new Error('createButton() not implemented');
  }

  createCheckbox() {
    throw new Error('createCheckbox() not implemented');
  }
}

class WebFactory extends GuiFactory {
  createButton() {
    return new WebButton();
  }

  createCheckbox() {
    return new WebCheckbox();
  }
}

class MobileFactory extends GuiFactory {
  createButton() {
    return new MobileButton();
  }

  createCheckbox() {
    return new MobileCheckbox();
  }
}

function renderInterface(factory) {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  return [button.render(), checkbox.render()];
}

module.exports = { WebFactory, MobileFactory, renderInterface };

if (require.main === module) {
  const webFactory = new WebFactory();
  const mobileFactory = new MobileFactory();
  console.log('Web UI components:', renderInterface(webFactory));
  console.log('Mobile UI components:', renderInterface(mobileFactory));
}
